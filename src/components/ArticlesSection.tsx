import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ARA_ARTICLES } from '../data/articlesData';
import { SafeImage } from './SafeImage';

interface ArticlesSectionProps {
  onSelectArticle: (slug: string) => void;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({ onSelectArticle }) => {
  const handleArticleClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    // Allow Ctrl/Cmd/Middle click to open the dedicated URL in a new tab naturally
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onSelectArticle(slug);
  };

  return (
    <section
      id="tin-tuc"
      className="py-20 bg-[#F4ECDD] text-[#3F2E1F] border-b border-[#CDB083]/70 relative overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching reference aesthetic */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Tin Tức & Sự Kiện
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] tracking-tight font-serif text-balance leading-tight">
            Nhịp Đập Dự Án ARA
          </h2>
          <p className="mt-3.5 text-[#66513D] text-xs sm:text-sm md:text-base leading-relaxed text-balance max-w-2xl mx-auto">
            Cập nhật những bài viết phân tích chuyên sâu về quy hoạch, không gian sống xanh, chính sách tài chính và tiến độ xây dựng mới nhất tại Khu đô thị ARA.
          </p>
        </div>

        {/* 4 Articles in 1 Horizontal Row (Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ARA_ARTICLES.map((article) => {
            const articleUrl = `/bai-viet/${article.slug}`;
            return (
              <article
                key={article.id}
                className="group flex flex-col h-full bg-[#FAF6EE] rounded-xl overflow-hidden border border-[#CDB083]/85 shadow-sm hover:shadow-xl hover:border-[#9A7340] transition-all duration-300 hover:-translate-y-1"
              >
                <a
                  href={articleUrl}
                  onClick={(e) => handleArticleClick(e, article.slug)}
                  className="flex flex-col flex-1 h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7340] rounded-xl"
                  aria-label={`Đọc bài viết: ${article.title}`}
                >
                  {/* Thumbnail Image */}
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-[#2C1F14]">
                    <SafeImage
                      src={article.image}
                      alt={article.imageAlt}
                      fallbackTitle={article.title}
                      aspectRatioClass="aspect-16/10"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Compact Editorial Body */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    {/* Meta row: #TAG + Date */}
                    <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px]">
                      <span className="font-semibold tracking-wider text-[#9A7340] uppercase truncate">
                        {article.tag}
                      </span>
                      <time
                        dateTime={article.isoDate}
                        className="font-medium text-[#705B45] tabular-nums shrink-0"
                      >
                        {article.date}
                      </time>
                    </div>

                    {/* Serif Title */}
                    <h3 className="font-serif text-[19px] font-semibold text-[#3F2E1F] group-hover:text-[#9A7340] transition-colors leading-[1.3] mb-2.5 line-clamp-3">
                      {article.title}
                    </h3>

                    {/* Concise Excerpt */}
                    <p className="text-xs text-[#66513D] leading-relaxed line-clamp-3 mb-5">
                      {article.excerpt}
                    </p>

                    {/* CTA Outline Pill Button pinned at bottom */}
                    <div className="mt-auto pt-1">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#CDB083] bg-[#F4ECDD]/60 text-[11px] font-semibold tracking-wider uppercase text-[#78572F] group-hover:bg-[#3F2E1F] group-hover:text-[#F4ECDD] group-hover:border-[#3F2E1F] transition-colors">
                        <span>ĐỌC BÀI VIẾT</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
