import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * Static prerender script for Chaat Village.
 * Runs right after `vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr`
 * and outputs crawlable HTML for both "/" and "/menu".
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const basePath = process.env.VITE_BASE_PATH || '/';
const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;

const business = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src', 'data', 'business.json'), 'utf8')
);

const routes = [
  {
    url: normalizedBase,
    isHome: true,
    outFile: path.join(distDir, 'index.html'),
    title: business.seo.homeTitle,
    description: business.seo.homeDescription,
  },
  {
    url: `${normalizedBase}menu`,
    isHome: false,
    outFile: path.join(distDir, 'menu', 'index.html'),
    title: business.seo.menuTitle,
    description: business.seo.menuDescription,
  },
];

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHead({ title, description, isHome }) {
  const safeTitle = escapeAttr(title);
  const safeDesc = escapeAttr(description);
  const ogImage = `${normalizedBase}images/hero.jpg`;
  return [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDesc}" />`,
    `<meta property="og:type" content="${isHome ? 'restaurant' : 'website'}" />`,
    `<meta property="og:site_name" content="${escapeAttr(business.displayName)}" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ');
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');
  const entryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(entryUrl);

  for (const route of routes) {
    const appHtml = render(route.url);
    const headHtml = buildRouteHead(route);

    let html = template.replace('<!--app-html-->', appHtml);
    html = html.replace(
      /<!--route-head-->[\s\S]*?<!--\/route-head-->/,
      `<!--route-head-->\n    ${headHtml}\n    <!--/route-head-->`
    );

    fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
    fs.writeFileSync(route.outFile, html, 'utf8');
    console.log(`Prerendered ${route.url} -> ${path.relative(rootDir, route.outFile)}`);
  }

  // Provide SPA fallback for static hosts like GitHub Pages.
  fs.copyFileSync(path.join(distDir, 'index.html'), path.join(distDir, '404.html'));

  // Clean up temporary SSR build folder so dist/ stays clean.
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
