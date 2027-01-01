# ROHON-X04 Portfolio

Merged upgrade of the original ROHON portfolio and the interactive 3D intro experience.

## Run locally / Termux

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Build for static hosting:

```bash
npm run build
```

Deploy the generated `dist/` folder to a static host such as GitHub Pages (with suitable Vite base configuration), Netlify, or Vercel.

- `index.html`: upgraded interactive intro
- `src/config/site.ts`: profile, social links, skills and project content
- `classic.html`: original ROHON portfolio preserved
- `app.js`, `style.css`, `assets/`: original portfolio assets

© ROHON-X04. All rights reserved.
