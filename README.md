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

## Quozira chatbot and email inquiries

The floating Quozira Assistant is implemented in `src/components/ChatWidget.tsx` and sends conversations to the server-side `POST /api/chat` route. The route calls Claude using the server-only `ANTHROPIC_API_KEY`; it does not expose the key to the browser or use a third-party chat widget. The assistant is instructed to answer only questions about Quozira. If a response cannot be generated, the visitor sees a friendly error message.

The separate `POST /api/chat/inquiry` endpoint validates inquiry submissions and uses Resend server-side to email the inquiry to `info@quozira.com` by default and send the customer a personalized receipt. Set the server-only `CHAT_INQUIRY_TO_EMAIL` environment variable to change the destination. Email credentials are never included in browser code.

### Configure the chatbot and email inquiries in Vercel

1. In the Quozira project on Vercel, open **Settings → Environment Variables** and add `ANTHROPIC_API_KEY` with your private Anthropic API key.
2. To enable the separate email inquiry endpoint, in Resend add and verify the `quozira.com` sending domain, then create a private API key with permission to send email.
3. Add the email variables if using that endpoint:
   - `RESEND_API_KEY`: the private API key from Resend.
   - `RESEND_FROM_EMAIL`: a verified sender on the Quozira domain, for example `Quozira <info@quozira.com>`.
   - `CHAT_INQUIRY_TO_EMAIL` (optional): the inquiry recipient; defaults to `info@quozira.com`.
   - `CAREERS_TO_EMAIL` (optional): the careers application recipient; defaults to `careers@quozira.com`.
4. Select the environments where each feature should work (Production, Preview and/or Development), save the variables, and redeploy the project. Vercel applies changed environment variables to new deployments, not already-built deployments.

For local development, put these variables in the root `.env.local` file. Never add real values to `.env.example`, commit `.env.local`, or prefix any secret with `NEXT_PUBLIC_`. Remove legacy chat credentials from the website's Vercel settings if no other website feature depends on them.

### Configure staff administration

Set `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` and `ADMIN_SESSION_SECRET` server-side. Generate the password hash locally with Node.js using the same `scrypt` parameters the application verifies. `ADMIN_SESSION_SECRET` must contain at least 32 random characters and must not be shared with browser code.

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
