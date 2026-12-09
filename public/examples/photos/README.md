# Your R50 photos

Drop real shots in this folder named after the illustration they replace, then rebuild
(`npm run build`, `npm run dev`, or `docker compose up --build`). Nothing to register:
`scripts/sync-examples.mjs` scans this folder and the site prefers your photo over the
illustration automatically.

Accepted: `.jpg`, `.jpeg`, `.png`, `.webp`. Names must match an illustration:

- `day-skyline`, `night-skyline`, `portrait`, `action`, `street`, `pan`, `silky`,
  `ghost-crowd`, `indoor`, `bokeh-lights`
- `card-aperture`, `card-shutter`, `card-iso`, `card-exposure`
- `baby-window`, `baby-park`, `dog-run`, `dog-trail`, `york-park`

Example: `portrait.jpg` replaces `public/examples/illustrations/portrait.jpg`.

A file whose name matches no illustration is ignored with a warning at build time. If a
photo must live elsewhere, point to it in `photoOverrides` in `src/content/examples.ts`.
