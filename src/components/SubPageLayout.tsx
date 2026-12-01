import React from 'react';
import {
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Phone,
  MessageCircle,
  ShieldCheck,
  Maximize2,
  FileText,
  Info,
  Calendar,
} from 'lucide-react';
import type { SubPageData } from '../data/subPagesData';
import { PUBLISHED_ARTICLES } from '../data/articlesData';
import { PROJECT_DETAILS, ACTUAL_PROGRESS_PHOTOS } from '../data/projectData';
import { ADVISOR_PROFILE } from '../data/seoConfig';
import { SafeImage } from './SafeImage';
import { MasterPlan } from './MasterPlan';
import { Policies } from './Policies';
import { trackSeoEvent } from '../utils/analytics';

interface SubPageLayoutProps {
  page: SubPageData;
  onNavigate: (path: string) => void;
  onOpenConsultModal: () => void;
  onOpenImageModal: (url: string, title: string, caption?: string) => void;
}

export const SubPageLayout: React.FC<SubPageLayoutProps> = ({
  page,
  onNavigate,
  onOpenConsultModal,
  onOpenImageModal,
}) => {
  const relatedArticles = PUBLISHED_ARTICLES.filter((a) =>
    page.relatedArticleSlugs.includes(a.slug)
  );

  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#F4ECDD] text-[#3F2E1F]">
      {/* Breadcrumb & Hero Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#705B45] mb-6"
        >
          <a
            href="/"
            onClick={(e) => handleInternalLink(e, '/')}
            className="hover:text-[#9A7340] transition-colors font-medium"
          >
            Trang chủ
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#CDB083]" />
          <span className="text-[#9A7340] font-semibold">{page.h1}</span>
        </nav>

        <header className="mb-10">
          <span className="inline-block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            {page.kicker}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] leading-[1.14] tracking-tight text-balance mb-5">
            {page.h1}
          </h1>
          <div className="p-5 sm:p-6 rounded-xl bg-[#FAF6EE] border border-[#CDB083] border-l-4 border-l-[#9A7340] shadow-xs">
            <p className="text-sm sm:text-base text-[#4A3726] leading-relaxed">
              {page.leadSummary}
            </p>
          </div>
        </header>

        {/* Optional Featured Image with Explicit Render vs Actual Label */}
        {page.heroImage && (
          <figure className="mb-12">
            <div className="relative rounded-2xl overflow-hidden border border-[#CDB083] shadow-lg bg-[#2C1F14] aspect-16/9">
              <SafeImage
                src={page.heroImage.src}
                alt={page.heroImage.alt}
                fallbackTitle={page.h1}
                loading="eager"
                fetchPriority="high"
                width={1600}
                height={900}
                allowZoom={true}
                onZoom={() =>
                  onOpenImageModal(
                    page.heroImage!.src,
                    page.h1,
                    `${page.heroImage!.typeLabel}: ${page.heroImage!.caption}`
                  )
                }
                aspectRatioClass="aspect-16/9"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2C1F14]/85 border border-[#D6B56A]/50 text-[11px] font-semibold text-[#F0D48C] backdrop-blur-sm pointer-events-none">
                {page.heroImage.typeLabel}
              </span>
            </div>
            <figcaption className="mt-3 text-center text-xs text-[#705B45] italic">
              {page.heroImage.typeLabel}: {page.heroImage.caption}
            </figcaption>
          </figure>
        )}
      </div>

      {/* Optional Embedded Interactive Showcase Widget */}
      {page.embedWidget === 'masterplan' && (
        <div className="mb-14">
          <MasterPlan
            onOpenConsultModal={onOpenConsultModal}
            onOpenImageModal={onOpenImageModal}
            embeddedOnSubpage={true}
          />
        </div>
      )}

      {page.embedWidget === 'policies' && (
        <div className="mb-14">
          <Policies
            onOpenConsultModal={onOpenConsultModal}
            onOpenImageModal={onOpenImageModal}
            embeddedOnSubpage={true}
          />
        </div>
      )}

      {page.embedWidget === 'progress-gallery' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACTUAL_PROGRESS_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="group rounded-xl overflow-hidden border border-[#CDB083] bg-[#FAF6EE] shadow-sm hover:shadow-lg transition-all"
              >
                <div
                  onClick={() => onOpenImageModal(photo.url, photo.title, photo.desc)}
                  className="relative aspect-16/10 bg-[#2C1F14] cursor-pointer overflow-hidden"
                >
                  <SafeImage
                    src={photo.url}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    aspectRatioClass="aspect-16/10"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#2C1F14]/85 text-[#F0D48C] text-[10px] font-semibold border border-[#D6B56A]/45">
                    <Calendar className="w-3 h-3" />
                    <span>Ảnh thực tế {photo.capturedDate}</span>
                  </span>
                  <div className="absolute inset-0 bg-[#2C1F14]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-2.5 rounded-full bg-[#3F2E1F] text-[#F4ECDD] border border-[#D6B56A]/60">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <figcaption className="p-3.5 text-xs text-[#66513D] leading-relaxed">
                  <strong className="block text-[#3F2E1F] mb-0.5">{photo.title}</strong>
                  {photo.desc}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Structured Unique Body Sections */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#FAF6EE] border border-[#CDB083]/85 rounded-2xl p-6 sm:p-10 shadow-sm space-y-10">
          {page.sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3F2E1F] leading-snug">
                  {section.heading}
                </h2>
                {section.statusTag && (
                  <span className="px-3 py-1 rounded-full bg-[#E6D5B8] border border-[#CDB083] text-[11px] font-semibold text-[#78572F] shrink-0">
                    {section.statusTag}
                  </span>
                )}
              </div>

              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] text-[#4E3B2A] leading-[1.82]">
                  {p}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#3F2E1F] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9A7340] shrink-0 mt-2.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="overflow-x-auto rounded-xl border border-[#CDB083]/70 mt-4">
                  <table className="w-full text-left border-collapse">
                    <caption className="sr-only">{section.table.caption}</caption>
                    <thead>
                      <tr className="bg-[#3F2E1F] text-[#F0D48C] text-xs uppercase tracking-[0.12em]">
                        <th scope="col" className="py-3.5 px-4 sm:px-5 font-semibold w-1/3">
                          {section.table.headers[0]}
                        </th>
                        <th scope="col" className="py-3.5 px-4 sm:px-5 font-semibold">
                          {section.table.headers[1]}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#CDB083]/45 text-xs sm:text-sm">
                      {section.table.rows.map(([col1, col2], rIdx) => (
                        <tr
                          key={col1}
                          className={rIdx % 2 === 0 ? 'bg-[#FAF6EE]' : 'bg-[#F4ECDD]/65'}
                        >
                          <th
                            scope="row"
                            className="py-3 px-4 sm:px-5 font-semibold text-[#5A4430] align-top"
                          >
                            {col1}
                          </th>
                          <td className="py-3 px-4 sm:px-5 text-[#3F2E1F] leading-relaxed">
                            {col2}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {/* E-E-A-T Transparency & Advisory Disclaimer */}
          <aside className="p-5 rounded-xl bg-[#F4ECDD]/80 border border-[#CDB083]/80 flex flex-col sm:flex-row gap-4 items-start">
            <Info className="w-5 h-5 text-[#9A7340] shrink-0 mt-0.5" />
            <div className="text-xs text-[#5A4430] leading-relaxed space-y-1.5">
              <p className="font-semibold text-[#3F2E1F]">
                Minh bạch nguồn thông tin &amp; Vai trò tư vấn ({ADVISOR_PROFILE.name} – {ADVISOR_PROFILE.agency})
              </p>
              <p>{ADVISOR_PROFILE.editorialNotice}</p>
              <p>
                Xem thêm{' '}
                <a
                  href="/chinh-sach-bao-mat"
                  onClick={(e) => handleInternalLink(e, '/chinh-sach-bao-mat')}
                  className="underline font-semibold text-[#78572F] hover:text-[#3F2E1F]"
                >
                  Chính sách bảo mật &amp; Cơ chế đính chính thông tin
                </a>
                .
              </p>
            </div>
          </aside>

          {/* Conversion CTA Banner */}
          <div className="p-6 sm:p-8 rounded-xl bg-gradient-to-br from-[#2C1F14] via-[#3F2E1F] to-[#2C1F14] text-[#F4ECDD] border border-[#D6B56A]/45 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6B56A]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Tư Vấn Trực Tiếp · {ADVISOR_PROFILE.name}</span>
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#FAF6EE]">
                {page.ctaTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#E6D5B8]/90 leading-relaxed max-w-xl">
                {page.ctaDescription}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={PROJECT_DETAILS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackSeoEvent(page.ctaTrackingEvent, {
                    source_section: page.path,
                    event_label: page.ctaTitle,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#D6B56A] to-[#C89D4E] hover:brightness-110 text-[#2C1F14] text-xs font-bold uppercase tracking-wider transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Zalo Ngay</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  trackSeoEvent(page.ctaTrackingEvent, {
                    source_section: `${page.path}_modal`,
                  });
                  onOpenConsultModal();
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAF6EE]/10 hover:bg-[#FAF6EE]/20 border border-[#D6B56A]/60 text-[#FAF6EE] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#D6B56A]" />
                <span>Đăng Ký Tư Vấn</span>
              </button>
              <a
                href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                onClick={() => trackSeoEvent('click_hotline', { source_section: page.path })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#CDB083]/50 hover:bg-[#9A7340] text-[#FAF6EE] text-xs font-semibold tabular-nums transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D6B56A]" />
                <span>{PROJECT_DETAILS.hotlineDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Topic Cluster Internal Links */}
        <section aria-label="Chuyên mục liên quan" className="pt-4">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3F2E1F]">
              Tìm Hiểu Thêm Về Khu Đô Thị ARA Bình Minh
            </h2>
            <a
              href="/"
              onClick={(e) => handleInternalLink(e, '/')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#78572F] hover:text-[#3F2E1F]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Trang chủ</span>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.relatedPages.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleInternalLink(e, link.href)}
                className="p-4 rounded-xl bg-[#FAF6EE] border border-[#CDB083]/85 hover:border-[#9A7340] hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-lg font-semibold text-[#3F2E1F] group-hover:text-[#9A7340] transition-colors block mb-1">
                    {link.label}
                  </span>
                  <p className="text-xs text-[#66513D] leading-relaxed">{link.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A7340] uppercase tracking-wider">
                  <span>Xem chi tiết</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section aria-label="Bài viết phân tích liên quan" className="pt-4">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3F2E1F]">
                Bài Viết Phân Tích Liên Quan
              </h2>
              <a
                href="/tin-tuc"
                onClick={(e) => handleInternalLink(e, '/tin-tuc')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#78572F] hover:text-[#3F2E1F]"
              >
                <span>Tất cả bài viết</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedArticles.map((art) => (
                <article
                  key={art.id}
                  className="bg-[#FAF6EE] rounded-xl overflow-hidden border border-[#CDB083]/85 hover:border-[#9A7340] shadow-xs hover:shadow-lg transition-all group"
                >
                  <a
                    href={`/bai-viet/${art.slug}`}
                    onClick={(e) => handleInternalLink(e, `/bai-viet/${art.slug}`)}
                    className="flex flex-col sm:flex-row h-full"
                  >
                    <div className="sm:w-44 shrink-0 aspect-16/10 sm:aspect-auto bg-[#2C1F14] overflow-hidden">
                      <SafeImage
                        src={art.image}
                        alt={art.imageAlt}
                        fallbackTitle={art.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 flex flex-col justify-between flex-1">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9A7340]">
                          {art.categoryName} · {art.date}
                        </span>
                        <h3 className="font-serif text-lg font-semibold text-[#3F2E1F] group-hover:text-[#9A7340] transition-colors mt-1 mb-1.5 leading-snug">
                          {art.title}
                        </h3>
                        <p className="text-xs text-[#66513D] line-clamp-2 leading-relaxed">
                          {art.excerpt}
                        </p>
                      </div>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
