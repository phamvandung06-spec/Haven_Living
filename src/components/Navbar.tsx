import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { PROJECT_DETAILS } from '../data/projectData';
import { trackSeoEvent } from '../utils/analytics';

interface NavbarProps {
  onOpenConsultModal: () => void;
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = currentPath === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Tổng Quan', path: '/tong-quan', homeHash: '#tong-quan' },
    { label: 'Vị Trí', path: '/vi-tri', homeHash: '#vi-tri' },
    { label: 'Mặt Bằng', path: '/mat-bang', homeHash: '#mat-bang' },
    { label: 'Bảng Giá', path: '/bang-gia', homeHash: '#chinh-sach' },
    { label: 'Pháp Lý', path: '/phap-ly', homeHash: '#phap-ly' },
    { label: 'Tiện Ích', path: '/tien-ich', homeHash: '#tien-ich' },
    { label: 'Tiến Độ', path: '/tien-do', homeHash: '#tien-do' },
    { label: 'Tin Tức', path: '/tin-tuc', homeHash: undefined },
    { label: 'Liên Hệ', path: '/lien-he', homeHash: undefined },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    homeHash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    if (isHome && homeHash) {
      onNavigate('/', homeHash);
    } else {
      onNavigate(path);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-[#F4ECDD]/95 backdrop-blur-md shadow-sm shadow-[#3F2E1F]/10 py-3 border-[#CDB083] text-[#3F2E1F]'
          : 'bg-[#F4ECDD]/90 backdrop-blur-md py-3.5 border-[#CDB083]/70 text-[#3F2E1F]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3-Zone Top Bar */}
        <div className="flex items-center justify-between gap-4">
          {/* Zone 1: ARA Project Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 group py-0.5"
            aria-label="Khu Đô Thị ARA Bình Minh - Về trang chủ"
          >
            <img
              src="/images/logo-khu-do-thi-ara.webp"
              alt="Logo Khu Đô Thị ARA Bình Minh - Kiến Tạo Giá Trị Sống"
              width={132}
              height={44}
              decoding="async"
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Zone 2: Single-line clean text nav links (real crawlable SEO URLs!) */}
          <nav
            aria-label="Điều hướng chính Khu Đô Thị ARA Bình Minh"
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-xs font-semibold uppercase tracking-[0.06em]"
          >
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path, link.homeHash)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`transition-colors whitespace-nowrap shrink-0 hover:text-[#9A7340] hover:underline underline-offset-8 decoration-2 decoration-[#9A7340] ${
                    isActive
                      ? 'text-[#9A7340] underline underline-offset-8 decoration-2 decoration-[#9A7340]'
                      : 'text-[#3F2E1F]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Hotline CTA Button */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
              onClick={() => trackSeoEvent('click_hotline', { placement: 'navbar_desktop' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F4ECDD] bg-[#3F2E1F] hover:bg-[#9A7340] rounded-full transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer border border-[#CDB083]/40"
              title="Gọi Hotline tư vấn trực tiếp"
            >
              <Phone className="w-3.5 h-3.5 text-[#D6B56A]" />
              <span className="tabular-nums">Hotline: {PROJECT_DETAILS.hotlineDisplay}</span>
            </a>
          </div>

          {/* Mobile hamburger toggle & Hotline */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
              onClick={() => trackSeoEvent('click_hotline', { placement: 'navbar_mobile' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#3F2E1F] text-[#F4ECDD] hover:bg-[#9A7340] rounded-full whitespace-nowrap shadow-sm transition-colors"
              title="Gọi Hotline"
            >
              <Phone className="w-3 h-3 text-[#D6B56A]" />
              <span>Hotline</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#3F2E1F] hover:text-[#9A7340] transition-colors"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F4ECDD] border-b border-[#CDB083] px-6 py-5 mt-2 transition-all shadow-xl">
          <nav aria-label="Menu di động Khu Đô Thị ARA" className="flex flex-col gap-1.5 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path, link.homeHash)}
                className={`font-serif text-lg font-semibold py-2 border-b border-[#CDB083]/50 ${
                  currentPath === link.path
                    ? 'text-[#9A7340]'
                    : 'text-[#3F2E1F] hover:text-[#78572F]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                onClick={() => {
                  trackSeoEvent('click_hotline', { placement: 'navbar_mobile_drawer' });
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-[#F4ECDD] bg-[#3F2E1F] hover:bg-[#9A7340] rounded-full shadow-md transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D6B56A]" />
                <span className="tabular-nums">Hotline Tư Vấn: {PROJECT_DETAILS.hotlineDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
