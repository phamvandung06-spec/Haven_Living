import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  Phone,
  Share2,
  Check,
  ChevronRight,
  FileText,
  Sparkles,
  BookOpen,
  ShieldCheck,
  List,
} from 'lucide-react';
import { PUBLISHED_ARTICLES, ProjectArticle } from '../data/articlesData';
import { PROJECT_DETAILS } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { trackSeoEvent } from '../utils/analytics';

interface ArticleDetailPageProps {
  article: ProjectArticle;
  onNavigate: (path: string, hash?: string) => void;
  onOpenConsultModal: () => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const relatedArticles = PUBLISHED_ARTICLES
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  useEffect(() => {
    trackSeoEvent('view_article', {
      slug: article.slug,
      category: article.categoryName,
    });
  }, [article.slug, article.categoryName]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path, hash);
  };

  const sectionIds = article.sections.map((_, idx) => `muc-${idx + 1}`);

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#F4ECDD] text-[#3F2E1F]">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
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
          <a
            href="/tin-tuc"
            onClick={(e) => handleInternalLink(e, '/tin-tuc')}
            className="hover:text-[#9A7340] transition-colors font-medium"
          >
            Tin tức &amp; Phân tích
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#CDB083]" />
          <span className="text-[#9A7340] font-semibold">{article.categoryName}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E6D5B8] border border-[#CDB083] font-semibold tracking-wider text-[#78572F] uppercase">
                {article.tag}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#705B45] font-medium">
                <Clock className="w-3.5 h-3.5 text-[#9A7340]" />
                <span>{article.readTime}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#CDB083] bg-[#FAF6EE] hover:border-[#9A7340] text-xs font-semibold text-[#3F2E1F] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="text-emerald-800">Đã sao chép link</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#9A7340]" />
                  <span>Sao chép liên kết</span>
                </>
              )}
            </button>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#3F2E1F] leading-[1.18] tracking-tight mb-4">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-[#66513D] leading-relaxed font-medium">
            {article.excerpt}
          </p>

          {/* Related Hub Link */}
          <div className="mt-5 pt-4 border-t border-[#CDB083]/60 flex flex-wrap items-center justify-between gap-3 text-xs text-[#66513D]">
            <span className="font-semibold uppercase tracking-wider text-[#705B45]">
              Chuyên mục: {article.categoryName}
            </span>
            <a
              href={article.relatedHubPath}
              onClick={(e) => handleInternalLink(e, article.relatedHubPath)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#9A7340] hover:text-[#3F2E1F] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{article.relatedHubLabel}</span>
            </a>
          </div>
        </header>

        {/* Featured Hero Image */}
        <figure className="mb-9">
          {article.imageType === 'event' ? (
            <div className="relative rounded-2xl overflow-hidden border border-[#CDB083] shadow-lg bg-gradient-to-b from-[#2C1F14] via-[#3B1710] to-[#2C1F14] p-3 sm:p-5 flex justify-center">
              <SafeImage
                src={article.image}
                alt={article.imageAlt}
                fallbackTitle={article.title}
                loading="eager"
                fetchPriority="high"
                className="w-full max-w-xl rounded-xl shadow-md"
                imgClassName="w-full h-auto object-contain"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2C1F14]/85 text-[#F4ECDD] text-[11px] font-semibold border border-[#D6B56A]/45">
                Thư mời sự kiện
              </span>
            </div>
          ) : (
            <div className="relative rounded-2xl overflow-hidden border border-[#CDB083] shadow-lg bg-[#2C1F14] aspect-16/9">
              <SafeImage
                src={article.image}
                alt={article.imageAlt}
                fallbackTitle={article.title}
                aspectRatioClass="aspect-16/9"
                loading="eager"
                fetchPriority="high"
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2C1F14]/85 text-[#F4ECDD] text-[11px] font-semibold border border-[#D6B56A]/45">
                {article.imageType === 'actual' ? 'Ảnh chụp thực tế' : 'Phối cảnh minh họa'}
              </span>
            </div>
          )}
          <figcaption className="mt-3 text-center text-xs text-[#705B45] italic">
            {article.imageCaption}
          </figcaption>
        </figure>

        {/* Table of Contents (Mục lục) */}
        <nav
          aria-label="Mục lục bài viết"
          className="mb-8 p-5 sm:p-6 rounded-xl bg-[#FAF6EE] border border-[#CDB083]/85 shadow-xs"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#9A7340] mb-3">
            <List className="w-4 h-4" />
            <span>Mục Lục Bài Viết</span>
          </div>
          <ol className="space-y-2 text-xs sm:text-sm text-[#3F2E1F]">
            {article.sections.map((section, idx) => (
              <li key={sectionIds[idx]}>
                <a
                  href={`#${sectionIds[idx]}`}
                  className="inline-flex items-start gap-2 hover:text-[#9A7340] transition-colors leading-snug"
                >
                  <span className="font-semibold text-[#9A7340] tabular-nums">{idx + 1}.</span>
                  <span>{section.heading}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Key Takeaways Box */}
        <div className="mb-10 p-6 sm:p-7 rounded-xl bg-[#FAF6EE] border border-[#CDB083] border-l-4 border-l-[#9A7340] shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9A7340] mb-3.5">
            <Sparkles className="w-4 h-4" />
            <span>Tóm Tắt Nhanh Nội Dung Chính</span>
          </div>
          <ul className="space-y-2.5">
            {article.keyTakeaways.map((point, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-sm text-[#3F2E1F] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#9A7340] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Structured SEO Article Body */}
        <div className="bg-[#FAF6EE] border border-[#CDB083]/80 rounded-2xl p-6 sm:p-10 shadow-sm space-y-9">
          {article.sections.map((section, idx) => (
            <section key={sectionIds[idx]} id={sectionIds[idx]} className="space-y-4 scroll-mt-28">
              <h2 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#3F2E1F] leading-snug">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-[15px] text-[#4E3B2A] leading-[1.85]"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-1 pl-1">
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

              {section.image && (
                <figure className="my-5">
                  <div className="relative rounded-xl overflow-hidden border border-[#CDB083] shadow-sm bg-[#2C1F14] aspect-16/9">
                    <SafeImage
                      src={section.image.src}
                      alt={section.image.alt}
                      fallbackTitle={section.heading}
                      aspectRatioClass="aspect-16/9"
                      width={1200}
                      height={675}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-center text-xs text-[#705B45] italic">
                    {section.image.caption}
                  </figcaption>
                </figure>
              )}

              {section.highlightBox && (
                <div className="mt-4 p-5 rounded-xl bg-[#E6D5B8]/55 border border-[#CDB083]">
                  <h3 className="font-serif text-lg font-semibold text-[#3F2E1F] mb-1.5">
                    {section.highlightBox.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#574230] leading-relaxed">
                    {section.highlightBox.content}
                  </p>
                </div>
              )}
            </section>
          ))}

          {/* Source & Transparency Box */}
          {article.sources && article.sources.length > 0 && (
            <div className="p-5 rounded-xl bg-[#F4ECDD]/80 border border-[#CDB083]/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#78572F]">
                <ShieldCheck className="w-4 h-4 text-[#9A7340]" />
                <span>Nguồn Tham Khảo</span>
              </div>
              <ul className="text-xs text-[#66513D] space-y-1.5 list-disc pl-5">
                {article.sources.map((src, idx) => (
                  <li key={idx}>{src}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Article Consultation Banner */}
          <div className="mt-8 p-6 sm:p-8 rounded-xl bg-[#2C1F14] text-[#F4ECDD] border border-[#CDB083]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6B56A]">
                Hỗ Trợ Thông Tin Khu Đô Thị ARA
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#FAF6EE]">
                Nhận Bảng Giá Dự Kiến &amp; Hồ Sơ Pháp Lý Kiểm Chứng
              </h3>
              <p className="text-xs sm:text-sm text-[#E6D5B8]/85 leading-relaxed">
                Tư vấn trực tiếp phương án tài chính vay 70%, cố định lãi suất 7,2%/năm, ân hạn gốc 36 tháng và đặt lịch tham quan công trường thực tế.
              </p>
            </div>
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0 w-full md:w-auto">
              <a
                href={PROJECT_DETAILS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackSeoEvent('click_zalo', {
                    placement: 'article_detail_cta',
                    slug: article.slug,
                  })
                }
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D6B56A] hover:bg-[#CDB083] text-[#2C1F14] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Nhận Bảng Giá</span>
              </a>
              <a
                href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                onClick={() =>
                  trackSeoEvent('click_hotline', {
                    placement: 'article_detail_cta',
                    slug: article.slug,
                  })
                }
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#D6B56A]/60 hover:bg-[#3F2E1F] text-[#FAF6EE] text-xs font-semibold tracking-wider transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#D6B56A]" />
                <span className="tabular-nums">{PROJECT_DETAILS.hotlineDisplay}</span>
              </a>
            </div>
          </div>

          {/* SEO Keywords & Back Action */}
          <div className="pt-6 border-t border-[#CDB083]/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#705B45] mr-1">Chủ đề:</span>
              {article.keywords.map((kw, kIdx) => (
                <span
                  key={kIdx}
                  className="px-2.5 py-1 rounded-md bg-[#F4ECDD] border border-[#CDB083]/70 text-[11px] font-medium text-[#66513D]"
                >
                  {kw}
                </span>
              ))}
            </div>

            <a
              href="/tin-tuc"
              onClick={(e) => handleInternalLink(e, '/tin-tuc')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78572F] hover:text-[#3F2E1F] transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Tất cả bài viết</span>
            </a>
          </div>
        </div>
      </article>

      {/* Related Articles Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-14 border-t border-[#CDB083]/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-2">
              Đọc Thêm
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3F2E1F]">
              Bài Viết Liên Quan Về Khu Đô Thị ARA
            </h2>
          </div>
          <a
            href="/tin-tuc"
            onClick={(e) => handleInternalLink(e, '/tin-tuc')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A7340] hover:text-[#3F2E1F] transition-colors"
          >
            <span>Xem toàn bộ chuyên mục tin tức</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedArticles.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col h-full bg-[#FAF6EE] rounded-xl overflow-hidden border border-[#CDB083]/85 shadow-sm hover:shadow-xl hover:border-[#9A7340] transition-all duration-300 hover:-translate-y-1"
            >
              <a
                href={`/bai-viet/${item.slug}`}
                onClick={(e) => handleInternalLink(e, `/bai-viet/${item.slug}`)}
                className="flex flex-col flex-1 h-full"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden bg-[#2C1F14]">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    aspectRatioClass="aspect-16/10"
                    width={640}
                    height={400}
                    className="w-full h-full"
                    imgClassName={`${
                      item.imageType === 'event' ? 'object-cover object-[center_18%]' : 'object-cover'
                    } group-hover:scale-105`}
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2 text-[11px]">
                    <span className="font-semibold tracking-wider text-[#9A7340] uppercase">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#3F2E1F] group-hover:text-[#9A7340] transition-colors leading-snug mb-2 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#66513D] leading-relaxed line-clamp-2 mb-4">
                    {item.excerpt}
                  </p>
                  <div className="mt-auto">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#CDB083] bg-[#F4ECDD]/60 text-[11px] font-semibold tracking-wider uppercase text-[#78572F] group-hover:bg-[#3F2E1F] group-hover:text-[#F4ECDD] group-hover:border-[#3F2E1F] transition-colors">
                      <span>ĐỌC BÀI VIẾT</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
