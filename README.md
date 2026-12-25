# Ramesh R portfolio

Static single-page portfolio built with React, TypeScript, Vite and plain CSS.

## Local development

Use Node.js 26 LTS and npm. The exact Node version is in `.nvmrc`.
Run `npm ci` in the project root, then `npm run dev`. Open the local URL
printed by Vite. Press Ctrl+C to stop the server.

## Checks and production preview

- `npm run lint` checks the source with Oxlint.
- `npm run typecheck` checks TypeScript without bundling.
- `npm run build` checks types and builds the site in `dist/`.
- `npm run preview` serves the latest build locally at the URL printed by Vite.


## Portfolio content

Personal details, skills and projects live in `src/data/portfolio.ts`. Run
`npm run refresh-github` to update the cached public repository links and push dates before a build. Network failures keep the previous snapshot. No visitor API calls or GitHub credentials are required.

Keep private files in `_private/`. Everything in `public/` is copied to production.
Only place a reviewed, public-safe résumé at `public/ramesh-r-resume.pdf`.
Set `VITE_REVIEWED_RESUME=true` before building to display download links.

The Vite base is relative for GitHub Pages. Sections and projects use hash links.
Ctrl/Cmd + K opens commands, including motion settings and intro replay.
