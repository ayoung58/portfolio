# Deploy to Vercel

## Before the first deploy

1. **Profile photo** — add `public/profile/alvin.jpg` (or change `portrait.src` in `data/site.ts`).
2. **Production URL** — in the Vercel project → **Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` = `https://your-domain.vercel.app` (or your custom domain, no trailing slash)
   Used for Open Graph, Twitter cards, `sitemap.xml`, and `robots.txt`.
3. **Resume (optional)** — `public/resume.pdf` and uncomment the resume button in `components/hero.tsx` if you want it.
4. **Smoke test locally:**
   ```bash
   npm run build
   npm start
   ```
   Open http://localhost:3000 and click through projects, experience media, and the sidebar.

## Deploy

1. Push this repo to GitHub (if it is not already).
2. [vercel.com/new](https://vercel.com/new) → Import the repository.
3. Framework preset: **Next.js** (defaults are fine).
4. Deploy. Vercel sets `VERCEL_URL` automatically; add `NEXT_PUBLIC_SITE_URL` when you know the final hostname.
5. After deploy: **Project → Settings → Domains** to add a custom domain if you have one.

## After deploy

- Set `site.url` in `data/site.ts` to match your live URL (fallback for local dev without env vars).
- Share the link; test social previews with [opengraph.xyz](https://www.opengraph.xyz/) once `NEXT_PUBLIC_SITE_URL` is set.

No extra env vars are required for this static portfolio (no database or API keys).