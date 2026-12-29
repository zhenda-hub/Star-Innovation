# Star Innovation Website · 星动科技官网

[中文](./README.md) | English

Star Innovation offers websites, custom applications, business systems and automation tools.

## Live URL

- **Production**: https://star-innovation.pages.dev/

## Tech Stack

- [Astro](https://astro.build) 7 (static output)
- [Tailwind CSS](https://tailwindcss.com) v4
- [Cloudflare Pages](https://pages.cloudflare.com) deployment

## Local Development

```bash
npm install
npm run dev        # start dev server with HMR
npm run build      # build to dist/
npm run preview    # preview the production build
```

## Deployment

```bash
npm run build
npx wrangler pages deploy dist --project-name star-innovation
```

## Pages

| Page | Route |
|------|-------|
| Home | `/` |
| Software Development | `/software/` |
| Services and pricing | `/pricing/` |
| About | `/about/` |
| Contact | `/contact/` |
| 404 | `/404` |

Edit `src/data/services.ts` for pricing and inquiry options. Customers send inquiries through their mail app.

After building, run `node --test tests/pricing.test.mjs` to check prices and inquiry links.

## Project Structure

```
src/
├── components/     # components (Header/Footer/BusinessCard, etc.)
├── data/site.ts    # site & business content (data-driven, all copy lives here)
├── layouts/        # layouts
├── pages/          # pages
├── scripts/        # client-side scripts (theme toggle)
└── styles/         # global styles & design system (jade green + champagne gold)
```

## Content Maintenance

Edit softwareServices in `src/data/site.ts`. The two inactive business pages retain their data and use underscore-prefixed filenames to exclude routes. Remove the prefix and restore navigation and contact options to reactivate them.

## Branching Convention

```
main ← single trunk (production code)
feature/* ← feature iteration branches (merged back into main when complete)
```

Features are developed on feature branches and merged back into `main` when complete.
