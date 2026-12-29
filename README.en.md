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
| Projects | `/projects/` · `/projects/[slug]/` |
| Services and pricing | `/pricing/` |
| About | `/about/` |
| Contact | `/contact/` |
| 404 | `/404` |

Edit `src/data/services.json` for pricing and inquiry options. Customers send inquiries through their mail app.

### Local Keystatic editor

Run `npm run admin` and open [Keystatic](http://127.0.0.1:4322/keystatic/) or the [live site](http://127.0.0.1:4322/). Keep the unauthenticated editor on loopback only. Saving writes company, software, services and FAQ JSON files under `src/data/` without committing or deploying. Only this command uses `astro.admin.mjs`. Deploy the static `dist/` from `npm run build` with the default config.

After building, run `node --test` to check prices and inquiry links.

### Projects

Manage projects at `/keystatic/collection/projects` locally. Use lowercase slugs, HTTPS links, and PNG, JPEG, WebP or AVIF screenshots. New projects default to draft. Only published entries and their referenced images are built. The first three featured projects by ascending order appear on the homepage. Drafts can still be tracked by Git.

## Project Structure

```
src/
├── components/     # components (Header/Footer/BusinessCard, etc.)
├── data/           # CMS content and business settings
├── layouts/        # layouts
├── pages/          # pages
├── scripts/        # client-side scripts (theme toggle)
└── styles/         # global styles & design system (jade green + champagne gold)
```

## Content Maintenance

Edit softwareServices in `src/data/software.json`. The two inactive business pages retain their data and use underscore-prefixed filenames to exclude routes. Remove the prefix and restore navigation and contact options to reactivate them.

## Branching Convention

```
main ← single trunk (production code)
feature/* ← feature iteration branches (merged back into main when complete)
```

Features are developed on feature branches and merged back into `main` when complete.
