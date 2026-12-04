import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { PROJECTS } from './src/data/portfolio.js';

const SITE_ORIGIN = 'https://alambinamin.github.io';

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteMeta(baseHtml, { path, title, description }) {
  const fullUrl = `${SITE_ORIGIN}${path}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${fullUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${fullUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
}

function staticRoutesAndSitemapPlugin() {
  return {
    name: 'static-routes-and-sitemap',
    closeBundle() {
      const idxPath = resolve('dist/index.html');
      if (!existsSync(idxPath)) return;

      const baseHtml = readFileSync(idxPath, 'utf8');
      copyFileSync(idxPath, resolve('dist/404.html'));

      const staticRoutes = [
        {
          path: '/experience',
          title: 'Experience & Education — Md. Nurul Alam',
          description:
            'Enterprise systems engineering at Data Edge Limited (HPE Enterprise & Data Centers), IT support at PC Tech, and B.Sc. CSE credentials.',
        },
        {
          path: '/projects',
          title: 'Projects & Case Studies — Md. Nurul Alam',
          description:
            'Engineering dossiers across Mipro ERP, real-time NIDS, Service for Humanity, BiLSTM NLP, Google Gemini AI agents, and full-stack apps.',
        },
        {
          path: '/skills',
          title: 'Skills & Systems Lab — Md. Nurul Alam',
          description:
            'Technical capabilities across HPE Enterprise hardware, network security (Wireshark, Scapy, Nmap, Burp Suite), React/TypeScript, and 1,000+ solved CP problems.',
        },
        {
          path: '/contact',
          title: 'Contact & Resume — Md. Nurul Alam',
          description:
            'Direct corporate and personal contact channels plus interactive resume and downloadable CV for Md. Nurul Alam.',
        },
        ...PROJECTS.map((p) => ({
          path: `/projects/${p.slug}`,
          title: `${p.shortTitle} Case Study — Md. Nurul Alam`,
          description: p.summary,
        })),
      ];

      for (const route of staticRoutes) {
        const outFile = resolve(`dist${route.path}/index.html`);
        mkdirSync(dirname(outFile), { recursive: true });
        writeFileSync(outFile, injectRouteMeta(baseHtml, route), 'utf8');
      }

      const today = new Date().toISOString().slice(0, 10);
      const allPaths = ['/', ...staticRoutes.map((r) => r.path)];
      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allPaths
        .map(
          (p) =>
            `  <url>\n    <loc>${SITE_ORIGIN}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${p === '/' ? '1.0' : p.startsWith('/projects/') ? '0.7' : '0.8'}</priority>\n  </url>`
        )
        .join('\n')}\n</urlset>\n`;
      writeFileSync(resolve('dist/sitemap.xml'), sitemapXml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticRoutesAndSitemapPlugin()],
  base: '/',
});
