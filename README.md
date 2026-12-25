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

- Documentation pages are Markdown files in `src/docs`. Add new ones to `src/data/site.ts`.
- The animated flow on the home page is CSS only: `src/components/FlowAnimation.vue`.
- `npm run shots` and `npm run check` need Chromium from Playwright, or its path in `CHROME`.
