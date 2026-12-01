import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { PROJECT_DETAILS } from '../data/projectData';
import { trackSeoEvent } from '../utils/analytics';

interface FloatingActionsProps {
  onOpenConsultModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Floating Action Stack (Right Edge) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col gap-3 items-end pointer-events-auto">
        {/* Call Hotline */}
        <a
          href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
          onClick={() => trackSeoEvent('click_hotline', { placement: 'floating_desktop' })}
          className="group flex items-center gap-2.5 bg-gradient-to-r from-[#9A7340] via-[#B88D4F] to-[#9A7340] hover:brightness-110 text-[#FAF6EE] pl-4 pr-3 py-2.5 rounded-full shadow-xl shadow-[#3F2E1F]/25 transition-all hover:scale-105 border border-[#D6B56A]/50"
          title="Gọi Hotline tư vấn"
        >
          <span className="text-xs font-semibold tracking-wide tabular-nums">
            Hotline: {PROJECT_DETAILS.hotlineDisplay}
          </span>
          <div className="w-8 h-8 rounded-full bg-[#3F2E1F]/25 flex items-center justify-center">
            <Phone className="w-4 h-4 text-[#FAF6EE]" />
          </div>
        </a>

        {/* Zalo Direct Chat */}
        <a
          href={PROJECT_DETAILS.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackSeoEvent('click_zalo', { placement: 'floating_desktop' })}
          className="flex items-center gap-2.5 bg-[#3F2E1F] hover:bg-[#78572F] text-[#F4ECDD] px-4 py-2.5 rounded-full shadow-xl shadow-[#3F2E1F]/25 transition-all hover:scale-105 text-xs font-semibold border border-[#CDB083]/50"
          title="Chat qua Zalo"
        >
          <MessageCircle className="w-4 h-4 text-[#D6B56A]" />
          <span>Chat Zalo</span>
        </a>

        {/* Back To Top */}
        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-[#3F2E1F] text-[#F4ECDD] hover:bg-[#9A7340] flex items-center justify-center shadow-lg transition-colors border border-[#CDB083]/50 cursor-pointer"
            title="Cuộn lên đầu"
            aria-label="Cuộn lên đầu trang"
          >
            <ArrowUp className="w-4 h-4 text-[#D6B56A]" />
          </button>
        )}
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-[#2C1F14]/95 border-t border-[#CDB083]/40 backdrop-blur-md px-3 py-2 flex items-center justify-between gap-2 shadow-2xl">
        <a
          href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
          onClick={() => trackSeoEvent('click_hotline', { placement: 'floating_mobile' })}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-gradient-to-r from-[#9A7340] via-[#B88D4F] to-[#9A7340] text-[#FAF6EE] rounded-full text-xs font-semibold shadow-sm"
        >
          <Phone className="w-3.5 h-3.5" />
          <span className="tabular-nums">Hotline: {PROJECT_DETAILS.hotlineDisplay}</span>
        </a>

        <a
          href={PROJECT_DETAILS.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackSeoEvent('click_zalo', { placement: 'floating_mobile' })}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#3F2E1F] text-[#F4ECDD] border border-[#CDB083]/50 rounded-full text-xs font-semibold shadow-sm"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#D6B56A]" />
          <span>Chat Zalo</span>
        </a>
      </div>
    </>
  );
};
