import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://varunnimbolkar.com').replace(/\/+$/, '');

const SEO_ROUTES = [
  {
    path: '/',
    title: 'Varun Nimbolkar | Composer, Producer & Sitar Player',
    description:
      'Varun Nimbolkar is an Indian composer, producer and sitar player blending Hindustani classical traditions with contemporary and electronic sounds.',
    image: '/images/stage-mono.webp',
  },
  {
    path: '/about',
    title: 'About — Varun Nimbolkar',
    description:
      'Biography, live tours, and stage highlights of Varun Nimbolkar — Indian composer, producer and sitar player behind The Sitara Devi Project.',
    image: '/images/about/hero-stage.webp',
  },
  {
    path: '/music',
    title: 'Music — Varun Nimbolkar',
    description:
      'Listen to Varun Nimbolkar’s original releases, ragas, and genre-defying electronic compositions in The Listening Room.',
    image: '/images/CTA-Background.webp',
  },
  {
    path: '/gallery',
    title: 'Gallery — Varun Nimbolkar',
    description:
      'Through the lens: curated live concert photography, studio sessions, and performance moments with Varun Nimbolkar.',
    image: '/images/gallery/3ec210184a95b774-1440.webp',
  },
  {
    path: '/collab',
    title: 'Collaborations & Production Work — Varun Nimbolkar',
    description:
      'Selected cross-genre collaborations, production features, and brand partnerships by Varun Nimbolkar.',
    image: '/images/collab/collab-performance.webp',
  },
  {
    path: '/press',
    title: 'Press Release — Varun Nimbolkar',
    description:
      'Editorial features, music reviews, and press coverage of Varun Nimbolkar from Rolling Stone India, Mid-Day, Homegrown, and more.',
    image: '/images/DSC00337.webp',
  },
  {
    path: '/contact',
    title: 'Book Varun — Varun Nimbolkar',
    description:
      'Book Varun Nimbolkar for concerts, festivals, curated listening rooms, collaborations, and live electronic sitar performances.',
    image: '/images/contact-varun.jpg',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html;
}

function seoStaticPlugin() {
  return {
    name: 'seo-static-routes-and-sitemap',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const publicDir = path.resolve(process.cwd(), 'public');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

      // 1. Generate static HTML per route so social crawlers see route-specific metadata
      for (const route of SEO_ROUTES) {
        const fullUrl = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
        const fullImage = `${SITE_URL}${route.image}`;
        const t = escapeHtml(route.title);
        const d = escapeHtml(route.description);

        let html = baseHtml.replace(/https:\/\/varunnimbolkar\.com/g, SITE_URL);
        html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${t}</title>`);
        html = replaceTag(
          html,
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
          `<link rel="canonical" href="${fullUrl}" />`
        );
        html = replaceTag(
          html,
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="description" content="${d}" />`
        );
        html = replaceTag(
          html,
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:title" content="${t}" />`
        );
        html = replaceTag(
          html,
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:description" content="${d}" />`
        );
        html = replaceTag(
          html,
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:url" content="${fullUrl}" />`
        );
        html = replaceTag(
          html,
          /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:image" content="${fullImage}" />`
        );
        html = replaceTag(
          html,
          /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:title" content="${t}" />`
        );
        html = replaceTag(
          html,
          /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:description" content="${d}" />`
        );
        html = replaceTag(
          html,
          /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:image" content="${fullImage}" />`
        );

        if (route.path === '/') {
          fs.writeFileSync(indexHtmlPath, html, 'utf-8');
        } else {
          const slug = route.path.replace(/^\//, '');
          // Write both <route>.html (for cleanUrls / direct file match) and <route>/index.html
          fs.writeFileSync(path.join(distDir, `${slug}.html`), html, 'utf-8');
          const routeDir = path.join(distDir, slug);
          fs.mkdirSync(routeDir, { recursive: true });
          fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
        }
      }

      // 1b. Generate static 404.html so Vercel returns HTTP 404 with proper noindex metadata
      const notFoundTitle = escapeHtml('404 — Page Not Found | Varun Nimbolkar');
      const notFoundDesc = escapeHtml(
        "The page you're looking for could not be found. Explore Varun Nimbolkar's music, collaborations and work."
      );
      let notFoundHtml = baseHtml.replace(/https:\/\/varunnimbolkar\.com/g, SITE_URL);
      notFoundHtml = replaceTag(notFoundHtml, /<title>[\s\S]*?<\/title>/i, `<title>${notFoundTitle}</title>`);
      notFoundHtml = replaceTag(
        notFoundHtml,
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${notFoundDesc}" />`
      );
      notFoundHtml = replaceTag(
        notFoundHtml,
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:title" content="${notFoundTitle}" />`
      );
      notFoundHtml = replaceTag(
        notFoundHtml,
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${notFoundDesc}" />`
      );
      notFoundHtml = replaceTag(
        notFoundHtml,
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:title" content="${notFoundTitle}" />`
      );
      notFoundHtml = replaceTag(
        notFoundHtml,
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:description" content="${notFoundDesc}" />`
      );
      notFoundHtml = notFoundHtml.replace(
        /<\/head>/i,
        '    <meta name="robots" content="noindex, follow" />\n  </head>'
      );
      fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

      // 2. Generate sitemap.xml (7 primary public routes only)
      const sitemapXml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...SEO_ROUTES.map((r) => `  <url>\n    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>\n  </url>`),
        '</urlset>',
        '',
      ].join('\n');
      fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

      // 3. Generate robots.txt
      const robotsTxt = [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        `Sitemap: ${SITE_URL}/sitemap.xml`,
        '',
      ].join('\n');
      fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
      fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
    },
  };
}

export default defineConfig({
  plugins: [seoStaticPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'vendor-three';
          if (id.includes('node_modules/react')) return 'vendor-react';
        },
      },
    },
  },
});
