import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { resolveRoute } from './App';
import { PUBLISHED_ARTICLES } from './data/articlesData';
import { SUB_PAGES_DATA } from './data/subPagesData';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  getCanonicalUrl,
  buildRouteJsonLd,
} from './data/seoConfig';

export interface PrerenderResult {
  path: string;
  appHtml: string;
  headHtml: string;
  noindex: boolean;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  canonicalUrl: string;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function getAllPrerenderRoutes(): string[] {
  const staticRoutes = [
    '/',
    ...Object.keys(SUB_PAGES_DATA),
    '/tin-tuc',
    '/lien-he',
    '/chinh-sach-bao-mat',
  ];
  const articleRoutes = PUBLISHED_ARTICLES.map((article) => `/bai-viet/${article.slug}`);
  return [...staticRoutes, ...articleRoutes, '/404'];
}

export function renderRoute(urlPath: string, gscVerification?: string): PrerenderResult {
  const resolved = resolveRoute(urlPath);
  const { meta, article } = resolved;
  const canonicalUrl = getCanonicalUrl(meta.path);
  const ogImage = meta.ogImage || DEFAULT_OG_IMAGE;
  const ogImageType = ogImage.endsWith('.png')
    ? 'image/png'
    : ogImage.endsWith('.webp')
      ? 'image/webp'
      : 'image/jpeg';
  const robotsContent = meta.noindex
    ? 'noindex, follow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  const jsonLd = JSON.stringify(buildRouteJsonLd(meta, article)).replace(/</g, '\\u003c');

  const headLines: string[] = [
    `<title>${escapeHtmlText(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(robotsContent)}" />`,
  ];

  if (gscVerification) {
    headLines.push(
      `<meta name="google-site-verification" content="${escapeHtmlAttr(gscVerification)}" />`
    );
  }

  if (!meta.noindex) {
    headLines.push(`<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`);
  }

  headLines.push(
    `<meta property="og:locale" content="vi_VN" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType || 'website')}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(SITE_NAME)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`,
    `<meta property="og:image:type" content="${escapeHtmlAttr(ogImageType)}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(meta.h1)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`,
    `<script id="ara-route-jsonld" type="application/ld+json">${jsonLd}</script>`
  );

  const appHtml = renderToString(<App initialPath={urlPath} />);

  return {
    path: resolved.normalizedPath,
    appHtml,
    headHtml: headLines.join('\n    '),
    noindex: Boolean(meta.noindex),
    lastmod: meta.lastmod,
    changefreq: meta.changefreq,
    priority: meta.priority,
    canonicalUrl,
  };
}
