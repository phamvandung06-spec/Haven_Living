import React from 'react';
import { Phone, MapPin, ShieldCheck, ArrowUp } from 'lucide-react';
import { PROJECT_DETAILS } from '../data/projectData';
import { CitySkylineBackdrop } from './ArchitecturalPatterns';

interface FooterProps {
  isArticlePage?: boolean;
  onNavigateHome?: (hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ isArticlePage = false, onNavigateHome }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (isArticlePage && onNavigateHome) {
      e.preventDefault();
      onNavigateHome(hash);
    }
  };

  const quickLinks = [
    { href: '#tong-quan', label: 'Tổng quan quy mô 19,3 ha' },
    { href: '#vi-tri', label: 'Vị trí kết nối ĐT741 & Vành Đai 4' },
    { href: '#tien-ich', label: 'Hệ sinh thái tiện ích xanh' },
    { href: '#mat-bang', label: 'Mặt bằng tổng thể Khu Đô Thị Ara' },
    { href: '#chinh-sach', label: 'Chính sách ưu đãi & gói vay 7,2%' },
    { href: '#tien-do', label: 'Hình ảnh thực tế hạ tầng điện âm' },
    { href: '#tin-tuc', label: 'Tin tức & Bài viết dự án ARA' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#3F2E1F] via-[#35261A] to-[#2C1F14] text-[#E6D5B8] border-t-4 border-[#D6B56A] pt-16 pb-16 overflow-hidden">
      {/* Vector City Skyline chìm dưới nền Footer */}
      <CitySkylineBackdrop />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Brand & Project Info */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/Logo_Ara_5db23274.png"
                alt="Logo chính thức dự án Khu Đô Thị Ara TP. Hồ Chí Minh"
                loading="lazy"
                decoding="async"
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </div>

            <p className="text-xs sm:text-sm text-[#E6D5B8]/90 leading-relaxed max-w-md">
              Khu đô thị sinh thái kiểu mẫu quy mô 19,3 ha tại TP. Hồ Chí Minh,
              kiến tạo môi trường sống trong lành, văn minh cùng hệ sinh thái tiện ích trọn vẹn và tiềm năng tăng trưởng vượt bậc.
            </p>

            <div className="pt-2 text-xs text-[#E6D5B8]/85 space-y-2">
              <p>
                <strong className="text-[#F4ECDD]">Chủ đầu tư:</strong> {PROJECT_DETAILS.developer}
              </p>
              <p>
                <strong className="text-[#F4ECDD]">Tên quy hoạch:</strong> {PROJECT_DETAILS.legalName}
              </p>
              <p>
                <strong className="text-[#F4ECDD]">Pháp lý:</strong> Hoàn thiện minh bạch, sổ hồng lâu dài
              </p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B56A]">
              Liên Kết Dự Án
            </h4>
            <ul className="text-xs sm:text-sm space-y-2.5 text-[#E6D5B8]">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={isArticlePage ? `/${link.href}` : link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="hover:text-[#D6B56A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B56A]">
              Liên Hệ Ban Quản Lý
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-[#F4ECDD]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6B56A] shrink-0 mt-0.5" />
                <span>TP. Hồ Chí Minh (Liền kề VSIP 2 & Vành Đai 4)</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D6B56A] shrink-0" />
                <span>
                  Hotline tư vấn:{' '}
                  <a
                    href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                    className="font-bold text-[#D6B56A] hover:text-[#F4ECDD] hover:underline tabular-nums"
                  >
                    {PROJECT_DETAILS.hotlineDisplay}
                  </a>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#D6B56A] shrink-0" />
                <span>Tiếp đón tham quan sa bàn & thực tế dự án (8:00 - 18:00)</span>
              </div>
            </div>

            <div className="pt-3">
              <a
                href={PROJECT_DETAILS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-3 px-6 bg-gradient-to-r from-[#9A7340] via-[#B88D4F] to-[#9A7340] hover:brightness-110 text-[#FAF6EE] rounded-full text-xs font-semibold transition-all text-center shadow-lg border border-[#D6B56A]/35"
              >
                Đăng Ký Nhận Bảng Giá Chính Thức
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-[#CDB083]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#CDB083]/85 gap-4">
          <p>© {new Date().getFullYear()} Khu Đô Thị ARA. Tất cả các quyền được bảo lưu.</p>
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
