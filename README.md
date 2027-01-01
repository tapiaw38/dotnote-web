# dotnote-web

The static website for [Dotnote](https://github.com/tapiaw38/dotnote): home page and documentation. Vue 3, Vite and vite-ssg.

```sh
npm install
npm run dev      # local development
npm run build    # static site in dist/
npm run preview  # serve dist/
npm run check    # after a build: links, console errors, overflow, screenshots in /tmp/dotnote-web
npm run shots    # retake the app screenshots from ../dotnote (or DOTNOTE_DIR)
```

## Base path

The site is served from `/` unless `BASE_PATH` says otherwise. To build and check it for a subdirectory:

```sh
BASE_PATH=/dotnote-web/ npm run build
BASE_PATH=/dotnote-web/ npm run check
```

Use the same value for `build`, `check` and `preview`. In code, build URLs to files in `public` from `import.meta.env.BASE_URL`; router links and internal links in the Markdown files get the base on their own.

## Deploy

`.github/workflows/pages.yml` builds and publishes to GitHub Pages on every push to `main`, and on demand. It takes `BASE_PATH` from the Pages settings. Before the first run, set **Settings → Pages → Source** to **GitHub Actions**.

Cloudflare Workers serves the same `dist/` as static assets (`wrangler.jsonc`). The build command is `npm run build` with `BASE_PATH` unset, then `npx wrangler deploy`. Do not add `@cloudflare/vite-plugin`: this site is pre-rendered, and Wrangler fails if it tries to rewrite `vite.config.ts`.

## Notes

- Documentation pages are Markdown files in `src/docs`. Add new ones to `src/data/site.ts`.
- The animated flow on the home page is CSS only: `src/components/FlowAnimation.vue`.
- `npm run shots` and `npm run check` need Chromium from Playwright, or its path in `CHROME`.
