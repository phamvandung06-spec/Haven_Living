import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle2,
  Phone,
  Share2,
  Check,
  ChevronRight,
  FileText,
  Sparkles,
} from 'lucide-react';
import { ARA_ARTICLES, ProjectArticle } from '../data/articlesData';
import { PROJECT_DETAILS } from '../data/projectData';
import { SafeImage } from './SafeImage';

interface ArticleDetailPageProps {
  article: ProjectArticle;
  onNavigateHome: (hash?: string) => void;
  onSelectArticle: (slug: string) => void;
  onOpenConsultModal: () => void;
}

const DEFAULT_SEO = {
  title: 'Khu Đô Thị Ara - Bảng Giá, Vị Trí, Mặt Bằng & Pháp Lý Mới Nhất 2026',
  description:
    'Khu Đô Thị Ara: vị trí đắc địa, quy hoạch 19,3 ha đồng bộ tiện ích, pháp lý minh bạch, bảng giá & chính sách ưu đãi mới nhất 2026. Hotline: 0972.114.877!',
  url: 'https://www.khudothiara.com.vn/',
  image: '/assets/aistudio/_nh___i_di_n_web_fa707f2d.png',
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  onNavigateHome,
  onSelectArticle,
}) => {
  const [copied, setCopied] = useState(false);

  const relatedArticles = ARA_ARTICLES.filter((item) => item.slug !== article.slug);

  // Dynamically update document SEO metadata & JSON-LD Article schema per dedicated URL
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}/bai-viet/${article.slug}`;
    document.title = `${article.seoTitle} | Khu Đô Thị ARA`;

    setMetaTag('name', 'description', article.seoDescription);
    setMetaTag('property', 'og:type', 'article');
    setMetaTag('property', 'og:title', article.seoTitle);
    setMetaTag('property', 'og:description', article.seoDescription);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', article.seoTitle);
    setMetaTag('name', 'twitter:description', article.seoDescription);

    const canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    // Inject Article + BreadcrumbList JSON-LD
    const scriptId = 'ara-article-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const structuredData = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        datePublished: article.isoDate,
        dateModified: article.isoDate,
        author: {
          '@type': 'Organization',
          name: 'Khu Đô Thị ARA',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Khu Đô Thị ARA',
          logo: {
            '@type': 'ImageObject',
            url: `${window.location.origin}/assets/aistudio/Logo_ch__A_v_ng__nh_kim_v_i_d_i_l__n_b_ng_d6e36dc8.png`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        keywords: article.keywords.join(', '),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Trang chủ',
            item: window.location.origin,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tin tức & Sự kiện',
            item: `${window.location.origin}/#tin-tuc`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: canonicalUrl,
          },
        ],
      },
    ];
    scriptEl.textContent = JSON.stringify(structuredData);

    return () => {
      // Restore default homepage SEO tags when navigating back
      document.title = DEFAULT_SEO.title;
      setMetaTag('name', 'description', DEFAULT_SEO.description);
      setMetaTag('property', 'og:type', 'website');
      setMetaTag('property', 'og:title', DEFAULT_SEO.title);
      setMetaTag('property', 'og:description', DEFAULT_SEO.description);
      setMetaTag('property', 'og:url', DEFAULT_SEO.url);
      setMetaTag('name', 'twitter:title', DEFAULT_SEO.title);
      setMetaTag('name', 'twitter:description', DEFAULT_SEO.description);
      if (canonicalLink) {
        canonicalLink.setAttribute('href', DEFAULT_SEO.url);
      }
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, [article]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleRelatedClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onSelectArticle(slug);
  };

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
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="hover:text-[#9A7340] transition-colors font-medium"
          >
            Trang chủ
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#CDB083]" />
          <a
            href="/#tin-tuc"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#tin-tuc');
            }}
            className="hover:text-[#9A7340] transition-colors font-medium"
          >
            Tin tức & Sự kiện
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
                <Calendar className="w-3.5 h-3.5 text-[#9A7340]" />
                <time dateTime={article.isoDate}>{article.date}</time>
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

          <h1 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-semibold text-[#3F2E1F] leading-[1.18] tracking-tight mb-4">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-[#66513D] leading-relaxed font-medium">
            {article.excerpt}
          </p>
        </header>

        {/* Featured Hero Image */}
        <figure className="mb-10">
          <div className="rounded-2xl overflow-hidden border border-[#CDB083] shadow-lg bg-[#2C1F14] aspect-16/9">
            <SafeImage
              src={article.image}
              alt={article.imageAlt}
              fallbackTitle={article.title}
              aspectRatioClass="aspect-16/9"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-center text-xs text-[#705B45] italic">
            {article.imageCaption}
          </figcaption>
        </figure>

        {/* Key Takeaways Box */}
        <div className="mb-10 p-6 sm:p-7 rounded-xl bg-[#FAF6EE] border border-[#CDB083] border-l-4 border-l-[#9A7340] shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9A7340] mb-3.5">
            <Sparkles className="w-4 h-4" />
            <span>Điểm Nhấn Chính Trong Bài Viết</span>
          </div>
          <ul className="space-y-2.5">
            {article.keyTakeaways.map((point, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm text-[#3F2E1F] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#9A7340] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Structured SEO Article Body */}
        <div className="bg-[#FAF6EE] border border-[#CDB083]/80 rounded-2xl p-6 sm:p-10 shadow-sm space-y-9">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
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

          {/* Article Consultation Banner */}
          <div className="mt-10 p-6 sm:p-8 rounded-xl bg-[#2C1F14] text-[#F4ECDD] border border-[#CDB083]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6B56A]">
                Phòng Kinh Doanh Dự Án Khu Đô Thị ARA
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#FAF6EE]">
                Nhận Trọn Bộ Bảng Giá & Hồ Sơ Pháp Lý Mới Nhất
              </h3>
              <p className="text-xs sm:text-sm text-[#E6D5B8]/85 leading-relaxed">
                Tư vấn trực tiếp phương án tài chính vay 70%, cố định lãi suất 7,2%/năm và đặt lịch tham quan thực tế miễn phí.
              </p>
            </div>
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0 w-full md:w-auto">
              <a
                href={PROJECT_DETAILS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D6B56A] hover:bg-[#CDB083] text-[#2C1F14] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Nhận Bảng Giá</span>
              </a>
              <a
                href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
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
              <span className="text-xs font-semibold text-[#705B45] mr-1">Từ khóa:</span>
              {article.keywords.map((kw, kIdx) => (
                <span
                  key={kIdx}
                  className="px-2.5 py-1 rounded-md bg-[#F4ECDD] border border-[#CDB083]/70 text-[11px] font-medium text-[#66513D]"
                >
                  {kw}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigateHome('#tin-tuc')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78572F] hover:text-[#3F2E1F] transition-colors shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại trang chủ</span>
            </button>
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
              Bài Viết Khác Về Khu Đô Thị ARA
            </h2>
          </div>
          <a
            href="/#tin-tuc"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#tin-tuc');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A7340] hover:text-[#3F2E1F] transition-colors"
          >
            <span>Xem trang dự án</span>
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
                onClick={(e) => handleRelatedClick(e, item.slug)}
                className="flex flex-col flex-1 h-full"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden bg-[#2C1F14]">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    aspectRatioClass="aspect-16/10"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2 text-[11px]">
                    <span className="font-semibold tracking-wider text-[#9A7340] uppercase">
                      {item.tag}
                    </span>
                    <time dateTime={item.isoDate} className="font-medium text-[#705B45] tabular-nums">
                      {item.date}
                    </time>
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
