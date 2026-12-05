This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses Next.js with TypeScript and the App Router. System font stacks avoid a build-time dependency on an external font service.

## SEO and analytics

The production canonical origin is `https://www.quozira.com`. Page metadata, canonical URLs, Open Graph and Twitter cards are defined with the route content. The generated `sitemap.xml` and `robots.txt` are available at the site root and are derived from the published routes and content.

To enable Google Analytics 4, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_GA_ID` to your actual GA4 Measurement ID. Leave it empty to keep Analytics disabled. Configure the same variable in your hosting provider when deploying, and confirm any required user-consent setup before collecting analytics.

For Google Search Console's HTML verification method, set `GOOGLE_SITE_VERIFICATION` to the token Search Console provides. No token is included by default. Domain-property DNS verification must be completed with your DNS provider; this project does not modify DNS.

## Workspace live-chat handoff

The website's `/api/chat` route stores visitor messages in the shared chat Supabase project. It sends a handoff to the Workspace when a visitor asks for a person or Ben cannot answer, including when `ANTHROPIC_API_KEY` is missing. The handoff creates or reuses a pending request and moves the conversation to `waiting_human`, so it appears in the Workspace Inbox. When a conversation is already `waiting_human` or `human_handling`, Ben stays silent and the customer message is still saved.

The website's server-side handoff request is a `POST` to the configured URL ending in `/api/chat/handoff`. It sends `Authorization: Bearer <shared secret>` and `Content-Type: application/json`, with this JSON body:

```json
{
  "conversationId": "the chat_conversations row ID",
  "reason": "A short reason for the handoff"
}
```

The Workspace endpoint must return a successful HTTP status and JSON containing `{ "ok": true }`. The website waits up to 8 seconds for this request. The live widget sends visitor messages to the website's same-origin `POST /api/chat` route; it does not call the Workspace endpoint from the browser.

Configure these server-side environment variables in the website's Vercel project under **Settings → Environment Variables**:

- `WORKSPACE_CHAT_HANDOFF_URL`: the deployed Workspace URL ending in `/api/chat/handoff`.
- `WEBSITE_SHARED_SECRET`: a private shared value. Set the exact same value in the Workspace Vercel project. Do not prefix it with `NEXT_PUBLIC_` or put it in source control.
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`: the existing server-side credentials for the same Supabase project used by the Workspace chat inbox.
- `ANTHROPIC_API_KEY`: the server-side key for Ben. If it is temporarily unavailable, the route queues the message for a human instead of rejecting the customer message before it is saved.

In the Supabase project that contains the website's chat tables, run `supabase/chat_agent_presence_setup.sql` from the Workspace repository if `public.agent_presence` is missing. Online checks count only users who are active in `chat_agents` and whose presence check-in is recent. The Workspace's heartbeat keeps that timestamp current while the agent is online.

After setting the variables, redeploy both Vercel projects. Test using the live website widget (not only the Workspace's built-in test widget): send a message, request a person, then confirm the conversation and pending handover appear in the Workspace Inbox. To test AI outage handling, temporarily disable the Anthropic key in a non-production environment; the visitor message should still be saved and queued. Never share environment-variable values or `.env.local` contents.

## IndexNow

The public routes in `src/lib/public-routes.ts` are shared by the generated sitemap and the IndexNow deployment callback. The callback is `POST /api/indexnow`; it is server-only and requires a bearer token in `INDEXNOW_DEPLOY_SECRET`. It accepts a JSON body containing:

```json
{
  "previousPaths": ["/", "/about"],
  "changedPaths": ["/about"]
}
```

Provide the route paths from the sitemap published by the preceding deployment in `previousPaths`. The callback submits newly listed routes, explicitly changed routes, and routes removed from the previous sitemap in one IndexNow batch (up to 10,000 URLs). Removed sitemap entries are treated as deliberate deletions. `changedPaths` must be current public routes; private, unknown, and non-canonical paths are rejected. Send `{"previousPaths":[],"changedPaths":[],"initialSync":true}` only for a one-time initial submission. An empty change set returns `204` without contacting IndexNow.

Configure these server-side environment variables in Vercel under **Project Settings → Environment Variables**, with the **Production** environment selected. Never prefix them with `NEXT_PUBLIC_`:

- `INDEXNOW_API_KEY`: the 8–128 character IndexNow key. It must match both the filename and contents of the root-level key file. The current key file is `public/00b8a6752e64425dba6910e72fb37333.txt`; the protocol requires the file and its key to be publicly readable. The key is a public verification token, not a confidential credential. Keeping the environment variable server-only prevents it from being included in client bundles; it is sent only in server-to-server IndexNow requests.
- `INDEXNOW_DEPLOY_SECRET`: a randomly generated secret of at least 32 characters. Keep it private. The same value must also be stored in GitHub under **Repository Settings → Secrets and variables → Actions → New repository secret**, named `INDEXNOW_DEPLOY_SECRET`, because the post-deploy workflow sends the callback's bearer token. It is not stored in the repository or passed to client code.

Generate the deployment secret locally in PowerShell; do not paste it into chat or a source file:

```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
[BitConverter]::ToString($bytes).Replace("-", "").ToLowerInvariant()
$rng.Dispose()
```

The workflow at `.github/workflows/indexnow-after-vercel-deploy.yml` listens for Vercel's GitHub `deployment_status` event. It runs only after a successful Production deployment for `main`, reads the previous successful Vercel deployment's sitemap, compares the deployment commits, and sends only changed public routes plus sitemap additions/deletions. It skips non-content repository changes, logs counts/statuses only, and does not retry rejected submissions. If it cannot retrieve an immutable previous production sitemap, it fails closed instead of submitting every URL. Vercel's GitHub integration deploys pushes to the production branch by default; confirm **Project Settings → Git** has `main` set as the Production Branch and that Production Git deployments are enabled.

After adding both settings above, push this workflow to `main`. Vercel will build and deploy that commit; after it reports success, GitHub Actions should show the `Notify IndexNow after Vercel production deployment` run. The workflow commit itself changes no public route content, so the callback should return `204`. To verify a real submission, make a genuine content update on a public page and push it to `main`; the resulting run should log only the submitted count and upstream status (`200` or `202`). A callback `202` means the request was accepted by IndexNow, not that indexing is guaranteed. The callback itself verifies the live key file and reports IndexNow's `400`, `403`, `422`, or `429` failures without retry loops.

Set verified phone, opening-hours and location values in `src/lib/data.ts` before publishing them. Blank optional contact fields are omitted from the site.

The implemented service pages reflect the services currently described in the project, including AI-assisted customer service with human review. Software development is not advertised because the current service content does not establish that Quozira provides it.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
