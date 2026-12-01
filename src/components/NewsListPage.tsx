import React, { useState } from 'react';
import { ChevronRight, ArrowRight, Calendar, Clock } from 'lucide-react';
import { PUBLISHED_ARTICLES } from '../data/articlesData';
import { TOPIC_HUB_LINKS } from '../data/subPagesData';
import { SafeImage } from './SafeImage';

interface NewsListPageProps {
  onNavigate: (path: string) => void;
}

export const NewsListPage: React.FC<NewsListPageProps> = ({ onNavigate }) => {
  const categories = ['Tất cả', ...Array.from(new Set(PUBLISHED_ARTICLES.map((a) => a.categoryName)))];
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');

  const filtered =
    selectedCategory === 'Tất cả'
      ? PUBLISHED_ARTICLES
      : PUBLISHED_ARTICLES.filter((a) => a.categoryName === selectedCategory);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#F4ECDD] text-[#3F2E1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#705B45] mb-6"
        >
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="hover:text-[#9A7340] transition-colors font-medium"
          >
            Trang chủ
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#CDB083]" />
          <span className="text-[#9A7340] font-semibold">Tin tức &amp; Phân tích dự án</span>
        </nav>

        <header className="max-w-3xl mb-10">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Cẩm Nang Bất Động Sản · Khu Đô Thị ARA Bình Minh
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] leading-tight mb-4">
            Tin Tức &amp; Cẩm Nang Đầu Tư Khu Đô Thị ARA Bình Minh
          </h1>
          <p className="text-sm sm:text-base text-[#66513D] leading-relaxed">
            Tổng hợp bài viết phân tích khách quan về quy hoạch 19,3 ha, vị trí kết nối Chánh Phú Hòa – VSIP 2 – Vành Đai 4, bài toán tài chính vay Vietbank 7,2%/năm, tiện ích sống xanh và tiến độ thực tế tại Khu Đô Thị ARA Bình Minh.
          </p>
        </header>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-[#3F2E1F] text-[#F4ECDD] border-[#3F2E1F]'
                  : 'bg-[#FAF6EE] text-[#66513D] border-[#CDB083] hover:border-[#9A7340] hover:text-[#3F2E1F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col h-full bg-[#FAF6EE] rounded-xl overflow-hidden border border-[#CDB083]/85 shadow-sm hover:shadow-xl hover:border-[#9A7340] transition-all duration-300 hover:-translate-y-1"
            >
              <a
                href={`/bai-viet/${article.slug}`}
                onClick={(e) => handleLink(e, `/bai-viet/${article.slug}`)}
                className="flex flex-col flex-1 h-full"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden bg-[#2C1F14]">
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    fallbackTitle={article.title}
                    aspectRatioClass="aspect-16/10"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#2C1F14]/80 text-[#F0D48C] text-[10px] font-semibold">
                    {article.imageType === 'actual' ? 'Ảnh thực tế' : 'Phối cảnh minh họa'}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px] text-[#705B45]">
                    <span className="font-semibold tracking-wider text-[#9A7340] uppercase">
                      {article.categoryName}
                    </span>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#9A7340]" />
                        <time dateTime={article.isoDate}>{article.date}</time>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#9A7340]" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>
                  </div>

                  <h2 className="font-serif text-xl font-semibold text-[#3F2E1F] group-hover:text-[#9A7340] transition-colors leading-snug mb-2.5">
                    {article.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#66513D] leading-relaxed line-clamp-3 mb-5">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-[#CDB083]/50">
                    <span className="text-[11px] text-[#705B45] font-medium">
                      Tác giả: {article.author.name}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#78572F] group-hover:text-[#3F2E1F]">
                      <span>Đọc bài</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>

        {/* Topic Hub Cross-Navigation */}
        <section className="pt-10 border-t border-[#CDB083]">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3F2E1F] mb-5">
            Chuyên Mục Hồ Sơ Dự Án Khu Đô Thị ARA Bình Minh
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {TOPIC_HUB_LINKS.filter((item) => item.href !== '/tin-tuc').map((hub) => (
              <a
                key={hub.href}
                href={hub.href}
                onClick={(e) => handleLink(e, hub.href)}
                className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#CDB083]/80 hover:border-[#9A7340] transition-colors"
              >
                <span className="font-serif text-base font-semibold text-[#3F2E1F] block">
                  {hub.label}
                </span>
                <span className="text-[11px] text-[#66513D] mt-0.5 block">{hub.desc}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
