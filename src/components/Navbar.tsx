import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { PROJECT_DETAILS } from '../data/projectData';

interface NavbarProps {
  onOpenConsultModal: () => void;
  isArticlePage?: boolean;
  onNavigateHome?: (hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isArticlePage = false, onNavigateHome }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Chuyên Gia', href: '#chuyen-gia' },
    { label: 'Tổng Quan', href: '#tong-quan' },
    { label: 'Vị Trí', href: '#vi-tri' },
    { label: 'Tiện Ích', href: '#tien-ich' },
    { label: 'Mặt Bằng', href: '#mat-bang' },
    { label: 'Chính Sách', href: '#chinh-sach' },
    { label: 'Tiến Độ', href: '#tien-do' },
    { label: 'Tin Tức', href: '#tin-tuc' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash?: string) => {
    setMobileMenuOpen(false);
    if (isArticlePage && onNavigateHome) {
      e.preventDefault();
      onNavigateHome(hash);
    } else if (!hash && onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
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
        <div className="flex items-center justify-between gap-6">
          {/* Zone 1: Official ARA Project Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e)}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 group py-0.5"
            aria-label="Khu Đô Thị ARA - Về đầu trang"
          >
            <img
              src="/assets/aistudio/Logo_Ara_5db23274.png"
              alt="Logo Khu Đô Thị Ara - Kiến Tạo Giá Trị Sống"
              decoding="async"
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Zone 2: Single-line clean text nav links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs font-semibold uppercase tracking-[0.07em]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={isArticlePage ? `/${link.href}` : link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-[#3F2E1F] transition-colors whitespace-nowrap shrink-0 hover:text-[#9A7340] hover:underline underline-offset-8 decoration-2 decoration-[#9A7340]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Hotline CTA Button */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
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
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (theara.vn sand theme) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F4ECDD] border-b border-[#CDB083] px-6 py-5 mt-2 transition-all shadow-xl">
          <nav className="flex flex-col gap-2 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={isArticlePage ? `/${link.href}` : link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-serif text-lg font-semibold text-[#3F2E1F] hover:text-[#78572F] py-2 border-b border-[#CDB083]/50"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                onClick={() => setMobileMenuOpen(false)}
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
