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
import { LeadForm } from './components/LeadForm';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { ImageModal } from './components/ImageModal';
import { ConsultModal } from './components/ConsultModal';
import { getArticleBySlug } from './data/articlesData';

function parseArticleSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/bai-viet\/([^/?#]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  // Dedicated URL routing state for /bai-viet/:slug
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(() =>
    parseArticleSlugFromPath(window.location.pathname)
  );

  // Modal states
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

  useEffect(() => {
    const handlePopState = () => {
      const slug = parseArticleSlugFromPath(window.location.pathname);
      setActiveArticleSlug(slug);
      if (slug) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectArticle = useCallback((slug: string) => {
    const targetPath = `/bai-viet/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ articleSlug: slug }, '', targetPath);
    }
    setActiveArticleSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback((hash?: string) => {
    const targetUrl = hash ? `/${hash}` : '/';
    if (window.location.pathname !== '/' || window.location.hash !== (hash || '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setActiveArticleSlug(null);

    if (hash) {
      // Wait for homepage sections to mount before scrolling to target anchor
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
  }, []);

  const activeArticle = activeArticleSlug ? getArticleBySlug(activeArticleSlug) : undefined;

  const handleOpenImageModal = (url: string, title: string, caption?: string) => {
    setImageModalData({
      isOpen: true,
      url,
      title,
      caption,
    });
  };

  const handleCloseImageModal = () => {
    setImageModalData((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-[#F4ECDD] text-[#3F2E1F] font-sans selection:bg-[#3F2E1F] selection:text-[#D6B56A]">
      {/* Navigation Top Bar */}
      <Navbar
        onOpenConsultModal={() => setConsultModalOpen(true)}
        isArticlePage={Boolean(activeArticle)}
        onNavigateHome={handleNavigateHome}
      />

      {/* Main Content: Either Dedicated SEO Article Page or Homepage */}
      <main>
        {activeArticle ? (
          <ArticleDetailPage
            article={activeArticle}
            onNavigateHome={handleNavigateHome}
            onSelectArticle={handleSelectArticle}
            onOpenConsultModal={() => setConsultModalOpen(true)}
          />
        ) : (
          <>
            {/* 1. Personal Branding Profile & Lĩnh Vực Chuyên Môn */}
            <PersonalProfile onOpenConsultModal={() => setConsultModalOpen(true)} />

            {/* 2. Hero Section of Khu Đô Thị ARA */}
            <Hero
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />

            {/* 3. Overview & Core Pillars */}
            <Overview
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />

            {/* 4. Location & Regional Transport */}
            <Location
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />

            {/* 5. Eco Amenities & Connectivity */}
            <Amenities
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />

            {/* 6. Master Plan & Product Types */}
            <MasterPlan
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />

            {/* 7. Sales Policies & Loan Calculator */}
            <Policies
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />

            {/* 8. Actual Construction & Infrastructure Photos */}
            <ActualProgress
              onOpenConsultModal={() => setConsultModalOpen(true)}
              onOpenImageModal={handleOpenImageModal}
            />

            {/* 9. Frequently Asked Questions */}
            <FAQSection />

            {/* 10. SEO Articles & Project News (Immediately above Lead Form) */}
            <ArticlesSection onSelectArticle={handleSelectArticle} />

            {/* 11. High-converting Lead Registration Form */}
            <LeadForm />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        isArticlePage={Boolean(activeArticle)}
        onNavigateHome={handleNavigateHome}
      />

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
