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

## IndexNow

The public routes in `src/lib/public-routes.ts` are shared by the generated sitemap and the IndexNow deployment callback. The callback is `POST /api/indexnow`; it is server-only and requires a bearer token in `INDEXNOW_DEPLOY_SECRET`. It accepts a JSON body containing:

```json
{
  "previousPaths": ["/", "/about"],
  "changedPaths": ["/about"]
}
```

Provide the route paths from the sitemap published by the preceding deployment in `previousPaths`. The callback submits newly listed routes, explicitly changed routes, and routes removed from the previous sitemap in one IndexNow batch (up to 10,000 URLs). Removed sitemap entries are treated as deliberate deletions. `changedPaths` must be current public routes; private, unknown, and non-canonical paths are rejected. Send `{"previousPaths":[],"changedPaths":[],"initialSync":true}` only for a one-time initial submission. An empty change set returns `204` without contacting IndexNow.

Configure these server-side environment variables in the production runtime (never prefix them with `NEXT_PUBLIC_`):

- `INDEXNOW_API_KEY`: the 8–128 character IndexNow key. It must match both the filename and contents of the root-level key file. The current key file is `public/00b8a6752e64425dba6910e72fb37333.txt`; the protocol requires the file and its key to be publicly readable. The key is a public verification token, not a confidential credential. Keeping the environment variable server-only prevents it from being included in client bundles; it is sent only in server-to-server IndexNow requests.
- `INDEXNOW_DEPLOY_SECRET`: a randomly generated secret of at least 32 characters. Keep it private and use it as the callback's `Authorization: Bearer <secret>` value.

To enable automatic notifications after the hosting provider is confirmed, configure a post-deploy task/webhook that:

1. Retains the preceding deployment's sitemap URL paths before replacing the live deployment.
2. Compares that snapshot with the new sitemap and identifies changed current routes (including the homepage when its content changes).
3. After the new deployment is live, sends the snapshot and changed routes to `https://www.quozira.com/api/indexnow` using the bearer secret.
4. Does not automatically retry failed callbacks. The callback never retries IndexNow requests; inspect server logs and handle `429` responses with a deliberate, bounded retry later rather than a retry loop.

Use the explicit `initialSync` payload once when connecting the first deployment. Do not send the full sitemap on subsequent deployments; send the previous sitemap snapshot and only changed current route paths. The endpoint reports IndexNow's `200`, `202`, `400`, `403`, `422`, and `429` outcomes and verifies the live key file before submitting. `200` and `202` mean received/accepted, not guaranteed search indexing.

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
