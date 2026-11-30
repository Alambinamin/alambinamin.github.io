# Md. Nurul Alam — Portfolio

Personal multi-page portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, **React Router**, and **Lucide Icons**.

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
│   ├── components/               # Floating navbar, command palette, reveal & card UI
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
