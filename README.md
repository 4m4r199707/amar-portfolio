# amar-portfolio

Personal site of Amar Kumara — live at https://4m4r199707.github.io/amar-portfolio/

Nothing-inspired design: monochrome, dot-matrix type (Doto), one red accent, and a
halftone portrait that boots up dot by dot.

## Edit content
Everything on the page comes from `app/data/profile.js`. Fill in `links.linkedin`,
`links.email` and `links.resume` there; their buttons stay hidden while empty.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy
Pushing to `main` runs `.github/workflows/nextjs.yml`, which builds a static export
(`next build` → `out/`) and publishes it to GitHub Pages. The `/amar-portfolio`
base path is set in `next.config.js` for production builds.
