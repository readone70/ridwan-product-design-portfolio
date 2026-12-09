# Ridwan Maruf: product design portfolio

Personal portfolio site with case studies, an About page and a printable résumé.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit content

All copy lives in typed files in `src/content/`, so no page code needs to change:

| What | File |
| --- | --- |
| Name, headline, contact links, experience, About page | `src/content/site.ts` |
| Case studies | `src/content/projects/*.ts` |
| Résumé wording | `src/content/resume.ts` |

After changing the résumé, regenerate the PDF (needs Chrome or Edge installed) and commit `public/resume.pdf`:

```bash
npm run resume:pdf
```

## Deploy

The site is ready for [Vercel](https://vercel.com): import this repository, keep the default Next.js settings and deploy. Every push to `main` redeploys.

Once you add a custom domain, set the `NEXT_PUBLIC_SITE_URL` environment variable (for example `https://ridwanmaruf.com`) so the sitemap and social previews use it.
