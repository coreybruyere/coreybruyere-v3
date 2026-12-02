# coreybruyere.com

Personal site. Static [Astro](https://astro.build) build deployed on Netlify (see `netlify.toml`).

The previous Gatsby + Contentful version (v3) lives in git history and as a frozen, working copy at [`/archive/v3/`](https://www.coreybruyere.com/archive/v3/). Earlier versions are on [`/archive/`](https://www.coreybruyere.com/archive/).

## Develop

Requires Node >= 22.23.4 and pnpm.

```sh
pnpm install
pnpm dev       # http://localhost:4321 (note: /archive/v3/ only resolves in preview/production)
pnpm build     # astro check + static build to dist/
pnpm preview   # serve dist/ at http://localhost:4321
```

## Content

Markdown in `src/content/`:

- `posts/` – articles, served at `/<slug>/`
- `work/` – portfolio entries shown in the home page scroller
- `pages/` – standalone pages (`about.md` → `/about/`)
- `home/index.md` – home page intro
- `tags.json` – tag names (posts reference tags by id)

Content was migrated from Contentful with `scripts/migrate-contentful.mjs`. Re-running it overwrites `src/content/`, so only do that if Contentful becomes the source of truth again.
