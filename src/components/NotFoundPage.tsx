import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { TOPIC_HUB_LINKS } from '../data/subPagesData';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="pt-28 pb-24 bg-[#F4ECDD] text-[#3F2E1F] min-h-[70vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7340] mb-3">
          <Compass className="w-4 h-4" />
          <span>Lỗi 404 · Không tìm thấy trang</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#3F2E1F] mb-4">
          Không Tìm Thấy Trang Yêu Cầu
        </h1>
        <p className="text-sm sm:text-base text-[#66513D] mb-8 leading-relaxed">
          Đường dẫn bạn truy cập không tồn tại hoặc đã được thay đổi. Vui lòng quay lại trang chủ Khu Đô Thị ARA Bình Minh hoặc chọn nhanh các chuyên mục bên dưới.
        </p>

        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#3F2E1F] hover:bg-[#9A7340] text-[#FAF6EE] text-xs font-semibold uppercase tracking-wider transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4 text-[#D6B56A]" />
          <span>Về Trang Chủ Khu Đô Thị ARA</span>
        </a>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
          {TOPIC_HUB_LINKS.slice(0, 6).map((hub) => (
            <a
              key={hub.href}
              href={hub.href}
              onClick={(e) => handleLink(e, hub.href)}
              className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#CDB083]/80 hover:border-[#9A7340] transition-colors"
            >
              <span className="font-serif text-base font-semibold text-[#3F2E1F] block">
                {hub.label}
              </span>
              <span className="text-[11px] text-[#66513D] block mt-0.5">{hub.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
