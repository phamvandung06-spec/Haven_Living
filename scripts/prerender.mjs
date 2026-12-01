import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SSR_DIR = path.resolve(ROOT_DIR, 'dist-ssr');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');

function findSsrEntryFile() {
  const candidates = ['entry-server.js', 'entry-server.mjs', 'entry-server.cjs'];
  for (const filename of candidates) {
    const fullPath = path.join(SSR_DIR, filename);
    if (fs.existsSync(fullPath)) {
      return fullPath;
    }
  }
  throw new Error(`Could not find SSR bundle in ${SSR_DIR}`);
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapXml(entries) {
  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.canonicalUrl)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${escapeXml(entry.changefreq)}</changefreq>
    <priority>${escapeXml(entry.priority)}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

async function runPrerender() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template at ${templatePath}`);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const ssrEntryPath = findSsrEntryFile();
  const ssrModule = await import(pathToFileURL(ssrEntryPath).href);

  const { getAllPrerenderRoutes, renderRoute } = ssrModule;
  const routes = getAllPrerenderRoutes();
  const gscVerification = process.env.VITE_GSC_VERIFICATION || '';

  const sitemapEntries = [];
  const headRegex = /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/;

  if (!headRegex.test(templateHtml)) {
    throw new Error('Template index.html is missing <!--seo-head-start-->...<!--seo-head-end--> markers');
  }
  if (!templateHtml.includes('<!--app-html-->')) {
    throw new Error('Template index.html is missing <!--app-html--> marker');
  }

  for (const route of routes) {
    const result = renderRoute(route, gscVerification);

    let html = templateHtml.replace(headRegex, result.headHtml);
    html = html.replace('<!--app-html-->', result.appHtml);

    let outputFile;
    if (route === '/') {
      outputFile = path.join(DIST_DIR, 'index.html');
    } else if (route === '/404') {
      outputFile = path.join(DIST_DIR, '404.html');
    } else {
      const cleanDir = route.replace(/^\/+/, '');
      outputFile = path.join(DIST_DIR, cleanDir, 'index.html');
      fs.mkdirSync(path.dirname(outputFile), { recursive: true });
    }

    fs.writeFileSync(outputFile, html, 'utf-8');

    if (!result.noindex) {
      sitemapEntries.push({
        canonicalUrl: result.canonicalUrl,
        lastmod: result.lastmod,
        changefreq: result.changefreq,
        priority: result.priority,
      });
    }
  }

  // Generate clean XML sitemap containing strictly canonical HTTP 200 indexable URLs
  const sitemapXml = buildSitemapXml(sitemapEntries);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  if (fs.existsSync(PUBLIC_DIR)) {
    fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  }

  // Clean up temporary SSR build directory
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(
    `[SSG Prerender] Rendered ${routes.length} routes (${sitemapEntries.length} indexable URLs + 404.html) and updated sitemap.xml.`
  );
}

runPrerender().catch((err) => {
  console.error('[SSG Prerender] Failed:', err);
  process.exit(1);
});
