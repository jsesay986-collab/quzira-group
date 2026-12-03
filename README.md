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
