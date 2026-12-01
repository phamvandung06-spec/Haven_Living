/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { PersonalProfile } from './components/PersonalProfile';
import { Hero } from './components/Hero';
import { Overview } from './components/Overview';
import { Location } from './components/Location';
import { Amenities } from './components/Amenities';
import { MasterPlan } from './components/MasterPlan';
import { Policies } from './components/Policies';
import { ActualProgress } from './components/ActualProgress';
import { FAQSection } from './components/FAQSection';
import { ArticlesSection } from './components/ArticlesSection';
import { ArticleDetailPage } from './components/ArticleDetailPage';
import { SubPageLayout } from './components/SubPageLayout';
import { NewsListPage } from './components/NewsListPage';
import { ContactPage } from './components/ContactPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { NotFoundPage } from './components/NotFoundPage';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { ImageModal } from './components/ImageModal';
import { ConsultModal } from './components/ConsultModal';
import { getArticleBySlug, type ProjectArticle } from './data/articlesData';
import { SUB_PAGES_DATA, type SubPageData } from './data/subPagesData';
import {
  ROUTE_SEO_META,
  DEFAULT_OG_IMAGE,
  normalizePathname,
  getCanonicalUrl,
  getArticleSeoMeta,
  buildRouteJsonLd,
  type RouteSeoMeta,
} from './data/seoConfig';
import { initAnalytics, trackPageView } from './utils/analytics';

export interface ResolvedRoute {
  kind: 'home' | 'subpage' | 'news' | 'contact' | 'privacy' | 'article' | 'not-found';
  normalizedPath: string;
  meta: RouteSeoMeta;
  subPage?: SubPageData;
  article?: ProjectArticle;
}

function parseArticleSlug(normalizedPath: string): string | null {
  const match = normalizedPath.match(/^\/bai-viet\/([^/?#]+)$/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export function resolveRoute(rawPath: string): ResolvedRoute {
  const normalizedPath = normalizePathname(rawPath);

  if (normalizedPath === '/') {
    return { kind: 'home', normalizedPath: '/', meta: ROUTE_SEO_META['/'] };
  }

  if (SUB_PAGES_DATA[normalizedPath]) {
    return {
      kind: 'subpage',
      normalizedPath,
      meta: ROUTE_SEO_META[normalizedPath] || ROUTE_SEO_META['/'],
      subPage: SUB_PAGES_DATA[normalizedPath],
    };
  }

  if (normalizedPath === '/tin-tuc') {
    return { kind: 'news', normalizedPath: '/tin-tuc', meta: ROUTE_SEO_META['/tin-tuc'] };
  }

  if (normalizedPath === '/lien-he') {
    return { kind: 'contact', normalizedPath: '/lien-he', meta: ROUTE_SEO_META['/lien-he'] };
  }

  if (normalizedPath === '/chinh-sach-bao-mat') {
    return {
      kind: 'privacy',
      normalizedPath: '/chinh-sach-bao-mat',
      meta: ROUTE_SEO_META['/chinh-sach-bao-mat'],
    };
  }

  const slug = parseArticleSlug(normalizedPath);
  if (slug) {
    const article = getArticleBySlug(slug);
    if (article) {
      return {
        kind: 'article',
        normalizedPath: `/bai-viet/${article.slug}`,
        meta: getArticleSeoMeta(article),
        article,
      };
    }
  }

  return {
    kind: 'not-found',
    normalizedPath: '/404',
    meta: ROUTE_SEO_META['/404'],
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function syncClientHeadMeta(resolved: ResolvedRoute) {
  const { meta, article } = resolved;
  const canonicalUrl = getCanonicalUrl(meta.path);
  const ogImage = meta.ogImage || DEFAULT_OG_IMAGE;
  const robotsContent = meta.noindex
    ? 'noindex, follow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'robots', robotsContent);
  setMetaTag('property', 'og:type', meta.ogType || 'website');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', ogImage);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', ogImage);

  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  const scriptId = 'ara-route-jsonld';
  let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(buildRouteJsonLd(meta, article));
}

export interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePathname(initialPath);
    if (typeof window !== 'undefined') return normalizePathname(window.location.pathname);
    return '/';
  });

  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [imageModalData, setImageModalData] = useState<{
    isOpen: boolean;
    url: string;
    title: string;
    caption?: string;
  }>({
    isOpen: false,
    url: '',
    title: '',
    caption: '',
  });

  const resolved = resolveRoute(currentPath);

  // Initialize optional GA4 once on client
  useEffect(() => {
    initAnalytics();
  }, []);

  // Keep browser back/forward history in sync
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
      if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Synchronize document head SEO tags & GA4 pageview on route transitions
  useEffect(() => {
    syncClientHeadMeta(resolved);
    trackPageView(resolved.normalizedPath, resolved.meta.title);
  }, [resolved.normalizedPath, resolved.meta.title]);

  const handleNavigate = useCallback((rawPath: string, hash?: string) => {
    const cleanPath = normalizePathname(rawPath);
    const targetUrl = hash ? `${cleanPath === '/' ? '' : cleanPath}${hash}` || '/' : cleanPath;

    if (typeof window !== 'undefined') {
      const currentFull = `${normalizePathname(window.location.pathname)}${window.location.hash}`;
      if (currentFull !== targetUrl) {
        window.history.pushState({ path: cleanPath }, '', targetUrl);
      }
    }

    setCurrentPath(cleanPath);

    if (typeof window !== 'undefined') {
      if (hash) {
        window.requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.querySelector(hash);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }, 60);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, []);

  const handleOpenImageModal = useCallback((url: string, title: string, caption?: string) => {
    setImageModalData({
      isOpen: true,
      url,
      title,
      caption,
    });
  }, []);

  const handleCloseImageModal = useCallback(() => {
    setImageModalData((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <div className="min-h-screen bg-[#F4ECDD] text-[#3F2E1F] font-sans selection:bg-[#3F2E1F] selection:text-[#D6B56A]">
      {/* Navigation Top Bar */}
      <Navbar
        onOpenConsultModal={() => setConsultModalOpen(true)}
        currentPath={resolved.normalizedPath}
        onNavigate={handleNavigate}
      />

      {/* Main Content routed cleanly across Homepage, Topic Cluster pages, News, Contact, Privacy, Articles & 404 */}
      <main>
        {resolved.kind === 'home' && (
          <>
            <PersonalProfile onOpenConsultModal={() => setConsultModalOpen(true)} />
            <Hero
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />
            <Overview
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
              onNavigate={handleNavigate}
            />
            <Location
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />
            <Amenities
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />
            <MasterPlan
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />
            <Policies
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />
            <ActualProgress
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />
            <FAQSection />
            <ArticlesSection onNavigate={handleNavigate} />
          </>
        )}

        {resolved.kind === 'subpage' && resolved.subPage && (
          <SubPageLayout
            page={resolved.subPage}
            onNavigate={handleNavigate}
            onOpenConsultModal={() => setConsultModalOpen(true)}
            onOpenImageModal={handleOpenImageModal}
          />
        )}

        {resolved.kind === 'news' && <NewsListPage onNavigate={handleNavigate} />}

        {resolved.kind === 'contact' && <ContactPage onNavigate={handleNavigate} />}

        {resolved.kind === 'privacy' && <PrivacyPolicyPage onNavigate={handleNavigate} />}

        {resolved.kind === 'article' && resolved.article && (
          <ArticleDetailPage
            article={resolved.article}
            onNavigate={handleNavigate}
            onOpenConsultModal={() => setConsultModalOpen(true)}
          />
        )}

        {resolved.kind === 'not-found' && <NotFoundPage onNavigate={handleNavigate} />}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Action Bars */}
      <FloatingActions onOpenConsultModal={() => setConsultModalOpen(true)} />

      {/* Reusable Modals */}
      <ConsultModal
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
      />

      <ImageModal
        isOpen={imageModalData.isOpen}
        onClose={handleCloseImageModal}
        imageUrl={imageModalData.url}
        title={imageModalData.title}
        caption={imageModalData.caption}
      />
    </div>
  );
}
