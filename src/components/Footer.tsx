import React from 'react';
import { Phone, MapPin, ShieldCheck, ArrowUp } from 'lucide-react';
import { PROJECT_DETAILS } from '../data/projectData';
import { ADVISOR_PROFILE } from '../data/seoConfig';
import { CitySkylineBackdrop } from './ArchitecturalPatterns';
import { trackSeoEvent } from '../utils/analytics';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInternalClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  const topicClusterLinks = [
    { href: '/tong-quan', label: 'Tổng quan quy mô 19,3 ha' },
    { href: '/vi-tri', label: 'Vị trí Chánh Phú Hòa & Vành Đai 4' },
    { href: '/bang-gia', label: 'Bảng giá dự kiến & gói vay 7,2%' },
    { href: '/phap-ly', label: 'Pháp lý 1/500 & sổ hồng lâu dài' },
    { href: '/chu-dau-tu', label: 'Chủ đầu tư Địa Ốc Bình Minh' },
    { href: '/mat-bang', label: 'Mặt bằng tổng thể Khu Đô Thị ARA' },
  ];

  const resourceLinks = [
    { href: '/nha-pho-ara', label: 'Thiết kế nhà phố 1 trệt 2 lầu' },
    { href: '/tien-ich', label: 'Tiện ích nội khu & liên kết vùng' },
    { href: '/tien-do', label: 'Tiến độ hạ tầng & xây dựng thực tế' },
    { href: '/tin-tuc', label: 'Tin tức & phân tích chuyên sâu' },
    { href: '/lien-he', label: 'Liên hệ tư vấn & đặt lịch tham quan' },
    { href: '/chinh-sach-bao-mat', label: 'Chính sách bảo mật & minh bạch' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#3F2E1F] via-[#35261A] to-[#2C1F14] text-[#E6D5B8] border-t-4 border-[#D6B56A] pt-16 pb-16 overflow-hidden">
      {/* Vector City Skyline chìm dưới nền Footer */}
      <CitySkylineBackdrop />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Brand & Project Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <a
              href="/"
              onClick={(e) => handleInternalClick(e, '/')}
              className="flex items-center gap-3 w-fit"
              aria-label="Khu Đô Thị ARA Bình Minh - Trang chủ"
            >
              <img
                src="/images/logo-khu-do-thi-ara.webp"
                alt="Logo dự án Khu Đô Thị ARA Bình Minh"
                width={220}
                height={74}
                loading="lazy"
                decoding="async"
                className="h-16 sm:h-18 w-auto object-contain"
              />
            </a>

            <p className="text-xs sm:text-sm text-[#E6D5B8]/90 leading-relaxed max-w-md">
              Khu Đô Thị ARA Bình Minh (tên pháp lý: {PROJECT_DETAILS.legalName}) quy mô 19,3 ha với 1.305 sản phẩm nhà phố 1 trệt 2 lầu, shophouse và nhà ở xã hội tại khu vực Chánh Phú Hòa, TP. Hồ Chí Minh.
            </p>

            <div className="pt-1 text-xs text-[#E6D5B8]/85 space-y-1.5">
              <p>
                <strong className="text-[#F4ECDD]">Chủ đầu tư:</strong> {PROJECT_DETAILS.developer}
              </p>
              <p>
                <strong className="text-[#F4ECDD]">Đơn vị tư vấn:</strong> {ADVISOR_PROFILE.name} – {ADVISOR_PROFILE.agency}
              </p>
              <p>
                <strong className="text-[#F4ECDD]">Pháp lý:</strong> Quy hoạch 1/500, sổ hồng riêng lâu dài
              </p>
            </div>
          </div>

          {/* Topic Cluster Column 1 */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B56A]">
              Chuyên Mục Dự Án
            </h4>
            <ul className="text-xs sm:text-sm space-y-2.5 text-[#E6D5B8]">
              {topicClusterLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleInternalClick(e, link.href)}
                    className="hover:text-[#D6B56A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Topic Cluster Column 2 */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B56A]">
              Sản Phẩm &amp; Thông Tin
            </h4>
            <ul className="text-xs sm:text-sm space-y-2.5 text-[#E6D5B8]">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleInternalClick(e, link.href)}
                    className="hover:text-[#D6B56A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B56A]">
              Liên Hệ Tư Vấn Dự Án
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-[#F4ECDD]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6B56A] shrink-0 mt-0.5" />
                <span>Chánh Phú Hòa, TP. Hồ Chí Minh (Trục ĐT741 – NE3, liền kề VSIP 2 &amp; Vành Đai 4)</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D6B56A] shrink-0" />
                <span>
                  Hotline:{' '}
                  <a
                    href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                    onClick={() => trackSeoEvent('click_hotline', { placement: 'footer' })}
                    className="font-bold text-[#D6B56A] hover:text-[#F4ECDD] hover:underline tabular-nums"
                  >
                    {PROJECT_DETAILS.hotlineDisplay}
                  </a>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#D6B56A] shrink-0" />
                <span>Hỗ trợ xem sa bàn &amp; thực tế ({ADVISOR_PROFILE.workingHours})</span>
              </div>
            </div>

            <div className="pt-3">
              <a
                href={PROJECT_DETAILS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSeoEvent('click_zalo', { placement: 'footer_price_list' })}
                className="inline-block py-3 px-6 bg-gradient-to-r from-[#9A7340] via-[#B88D4F] to-[#9A7340] hover:brightness-110 text-[#FAF6EE] rounded-full text-xs font-semibold transition-all text-center shadow-lg border border-[#D6B56A]/35"
              >
                Đăng Ký Nhận Bảng Giá Chính Thức
              </a>
            </div>
          </div>
        </div>

        {/* E-E-A-T Advisory Transparency Notice */}
        <div className="mb-6 p-4 rounded-xl bg-[#2C1F14]/70 border border-[#CDB083]/20 text-[11px] text-[#E6D5B8]/80 leading-relaxed">
          <strong className="text-[#D6B56A]">Lưu ý minh bạch thông tin:</strong>{' '}
          {ADVISOR_PROFILE.editorialNotice}
        </div>

        {/* Bottom copyright (deterministic year for hydration safety) */}
        <div className="pt-6 border-t border-[#CDB083]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#CDB083]/85 gap-4">
          <p>© 2026 Khu Đô Thị ARA Bình Minh · Kênh tư vấn thông tin dự án bởi Phạm Văn Dũng.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#E6D5B8] hover:text-[#D6B56A] transition-colors cursor-pointer"
          >
            <span>Về đầu trang</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#D6B56A]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
