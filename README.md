# Md. Nurul Alam — Portfolio (`v3.0.0`)

Personal multi-page portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, **React Router**, and **Lucide Icons** — featuring a deep midnight-navy & cyan design system (`Sora` + `Inter`), an interactive pixel-dot hero globe, and animated 3D isometric subpage scenes.

**Live Site:** [https://alambinamin.github.io](https://alambinamin.github.io)

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

## Project Structure

```text
├── public/                       # Optimized images, .nojekyll, manifest, robots, sitemap, CV PDF
├── src/
│   ├── components/               # Floating navbar, hero globe, 3D isometric scenes & cards
│   ├── data/portfolio.js         # Career, education, skills & 9 case studies
│   ├── pages/                    # Overview, Experience, Projects, Case Study, Skills, Contact
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js                # Generates dist/404.html fallback for SPA routes
```

## Deployment

Source code lives on `main`; the production `dist/` build is published to the `gh-pages` branch for GitHub Pages hosting.
