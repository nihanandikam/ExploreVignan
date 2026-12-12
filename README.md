# Explore Vignan

A responsive campus information website built with React, React Router and Lucide icons.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Add or change content

All content lives in `src/data/campusData.js`.

- **Add a place:** add an `item(...)` entry to a category's `subcategories`.
- **Add a category:** add an object to `categories`. It appears in the nav bar, home page cards and search automatically.
- **Icons:** use any name registered in `src/utils/icons.js` (import more from `lucide-react` there).

## Replace the placeholder photographs

1. Copy photos into `public/images/` (subfolders are fine).
2. Set `image` on an item (for example `'/images/blocks/a-block.jpg'`). A broken path falls back to the placeholder.
3. Replace the homepage banner by changing `siteConfig.heroImage`.
4. Optional: set `thumbnail` on an item to show a photo on its card instead of an icon.

## Branding

Colours and fonts are CSS variables at the top of `src/index.css` (`--black`, `--blue`, `--field`, `--font`, ...).
