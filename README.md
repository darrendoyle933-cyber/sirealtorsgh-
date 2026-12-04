# SI Realtors Ghana — Preview Rebuild

A Next.js App Router preview with public, demo-admin, customer, and property-detail routes. Client and listing copy is based on the supplied project brief; sample testimonials and sample listing records are identified as demo content. The customer and admin demonstrations store state in the browser's local storage and are not production authentication or cross-device storage.

## Run and build

Use Node.js 20 or later. Run `npm install`, then `npm run dev` for local development. Run `npm run typecheck` and `npm run build` before deployment. The Vercel project uses the Next.js framework and `npm run build`.

## Vercel deployment and SEO URL

Import this repository or its pull-request branch into Vercel. After Vercel creates a preview URL, set `NEXT_PUBLIC_SITE_URL` in the Vercel project to that exact HTTPS preview origin and redeploy. The sitemap, canonical metadata and Open Graph URLs use that deployment URL (or Vercel's deployment URL when available). Do not set the client's live `sirealtors.com` domain for this preview. Admin and customer pages are marked `noindex, nofollow` and omitted from the sitemap.

Public preview routes: `/`, `/properties/[id]`. Demo-only routes: `/admin`, `/customer`.

Demo staff login shown in the admin screen: `demo@sirealtors.com` / `demo123`. It is a front-end demonstration gate only and must not be used as production authentication.
