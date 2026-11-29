# Jal Matsya

Monorepo for the Jal Matsya website: **Next.js 16 · React 19 · Tailwind CSS v4 · shadcn/ui · Turborepo · Yarn workspaces**.

## Structure

```
.
├── apps/
│   └── web/                     # Next.js app (App Router)
│       ├── app/                 # routes, layouts
│       ├── components/          # app-specific components (providers, page sections)
│       ├── hooks/  lib/         # app-specific hooks / helpers
│       └── components.json      # shadcn config for app-level blocks
├── packages/
│   ├── ui/                      # @jal-matsya/ui — the design system
│   │   ├── src/components/      # shadcn primitives (button, card, dialog, …)
│   │   ├── src/hooks/           # shared hooks
│   │   ├── src/lib/utils.ts     # cn() helper
│   │   ├── src/styles/globals.css  # design tokens + Tailwind theme (single source of truth)
│   │   └── components.json      # shadcn config: components install here
│   ├── eslint-config/           # @jal-matsya/eslint-config — base / react-internal / next-js presets
│   └── typescript-config/       # @jal-matsya/typescript-config — base / react-library / nextjs
├── turbo.json
└── package.json                 # workspaces + root scripts
```

## Commands

| Command                        | What it does                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `yarn dev`                     | Run all apps in dev mode (web → http://localhost:3000)                                                  |
| `yarn build`                   | Static export of the site to `apps/web/out` (deployed to GitHub Pages)                                  |
| `yarn lint` / `yarn typecheck` | Lint / typecheck every workspace                                                                        |
| `yarn clean`                   | Full reset: delete build artifacts and all `node_modules` (then `yarn install`); `--dry-run` to preview |
| `yarn format`                  | Prettier (sorts Tailwind classes too)                                                                   |
| `yarn ui:add <name…>`          | Add shadcn components to `@jal-matsya/ui`, e.g. `yarn ui:add accordion popover`                         |
| `yarn workspace web add <pkg>` | Add a dependency to a specific workspace                                                                |

## Using the design system

```tsx
import { Button } from "@jal-matsya/ui/components/button"
import { cn } from "@jal-matsya/ui/lib/utils"
```

The app imports the stylesheet once, in `apps/web/app/layout.tsx`:

```tsx
import "@jal-matsya/ui/globals.css"
```

### Component showcase

`/component` (http://localhost:3000/component) shows every `@jal-matsya/ui` component with a live demo, search,
and a Light / Dark / System theme switcher.

- Demos live in `apps/web/components/showcase/demos/<component>.tsx`
- `apps/web/components/showcase/registry.ts` lists them (category, description, demo)
- **After `yarn ui:add <name>`**, add a demo file and a registry entry so the new component shows up

### Conventions

- **Primitives go in `@jal-matsya/ui`.** Generic and reusable means it belongs in `packages/ui`. Page sections and
  feature components stay in `apps/web/components`.
- **Tokens only.** Use semantic utilities (`bg-primary`, `text-muted-foreground`, `bg-success`) and never raw
  colours, so theming and dark mode work everywhere.
- **Changing the brand** means editing the CSS variables in `packages/ui/src/styles/globals.css`
  (`:root` = light, `.dark` = dark). To add a new token, define the variable in both blocks and map it in
  `@theme inline` as `--color-<name>`.
- **New app?** Add `apps/<name>`, depend on `@jal-matsya/ui`, set `transpilePackages: ["@jal-matsya/ui"]`, re-export
  `@jal-matsya/ui/postcss.config`, and import `@jal-matsya/ui/globals.css`.
- **No server/client-dependent output during render.** Dates, timezones, locale formatting
  (`toLocaleString`) and `Math.random()` differ between the server and the browser and cause hydration
  errors. Wrap such UI with `useIsClient()` from `@jal-matsya/ui/hooks/use-is-client` and render a skeleton first.
- **Local patches to shadcn files** are marked with an `@jal-matsya:` comment (currently `command.tsx`, `calendar.tsx`).
  Re-apply them if you regenerate a file with `ui:add --overwrite`.
- `@jal-matsya/ui` ships raw TypeScript (no build step). Next compiles it through `transpilePackages`.

## Environment variables

Each app keeps its own `.env*` files (e.g. `apps/web/.env.development`). Next.js loads them itself — nothing
needs to be declared in `turbo.json`.

| File                  | Committed? | Use for                                        |
| --------------------- | ---------- | ---------------------------------------------- |
| `.env.development`    | yes        | non-secret defaults for `yarn dev`             |
| `.env.production`     | yes        | non-secret defaults for `yarn build` / `start` |
| `.env*.local`, `.env` | no         | secrets and machine-specific overrides         |

- Variables used in the browser must be prefixed `NEXT_PUBLIC_` (they're inlined at build time).
- Lint picks up variable names from the app's `.env*` files automatically, so `turbo/no-undeclared-env-vars`
  only flags variables that aren't defined anywhere.
- `.env*` files are Turborepo `inputs` for `build` and `lint`, so changing a value invalidates the cache.
- If a variable will come from the shell or CI instead of a file, add it to `env` on the `build` task in
  `turbo.json` — Turborepo's strict mode filters out undeclared shell variables.

## Deployment (GitHub Pages)

The site is a static export (`output: "export"` in `apps/web/next.config.ts`), so it runs on
GitHub Pages without a Node server. `.github/workflows/deploy.yml` handles CI/CD:

- **Pull requests:** install, lint, typecheck and build. Nothing is deployed.
- **Push to `main`** (or **Run workflow** in the Actions tab): the same checks, then
  `apps/web/out` is published to GitHub Pages.

**One-time setup:** in the GitHub repo, open **Settings → Pages → Build and deployment** and set
**Source** to **GitHub Actions**, and under **Custom domain** enter `www.jalmatsya.com` and
tick **Enforce HTTPS**. The site is served at `https://www.jalmatsya.com/`.

DNS (at the domain registrar): `www` is a `CNAME` to `udaypawar.github.io`; the bare domain
`jalmatsya.com` has four `A` records, `185.199.108.153`, `185.199.109.153`,
`185.199.110.153` and `185.199.111.153`, so it redirects to `www`.

**Base path:** project sites live under `/<repo>`. CI reads it from `actions/configure-pages` and
passes it to the build as `PAGES_BASE_PATH`, so links, CSS and JS get the prefix automatically.
Use `next/link` for internal links (a plain `<a href="/…">` misses the prefix). Photos in
`public/images/` go through `next/image`; its loader adds the prefix. CI also passes the full
public URL as `SITE_URL` (canonical links, sitemap, structured data). With a custom domain both
follow automatically and nothing else needs to change.

**Images:** `yarn build` / `yarn dev` first run `scripts/optimize-images.mjs` (in `apps/web`),
which writes resized WebP copies of `public/images/*` to `public/_img/` (git-ignored).
`lib/image-loader.ts` points `next/image` at the right size. To add a photo, drop it in
`public/images/` and reference it as `/images/<file>`.

## SEO

Generated at build time from `apps/web/components/home/content.ts` (edit content there):

- `sitemap.xml`, `robots.txt` (all crawlers allowed, AI bots listed explicitly), `llms.txt`
  (Markdown summary for AI assistants), `manifest.webmanifest`
- Per-page titles, descriptions, canonical URLs and share cards (`/og.png`, `/og/<category>.png`)
- schema.org JSON-LD: LocalBusiness, BreadcrumbList, product lists with prices, FAQPage, VideoObject
- Helpers live in `apps/web/lib/seo.ts`. New indexable page? Add it to `sitePages` there.

`robots.txt` and `llms.txt` only take effect at a domain root, so they rely on the custom
domain. Submit `https://www.jalmatsya.com/sitemap.xml` in Google Search Console.

**Preview the export locally:**

```sh
yarn build
python3 -m http.server 4000 -d apps/web/out   # http://localhost:4000
```

`yarn start` (`next start`) does not work with a static export; use the command above instead.
