import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_LIST } from '../data/projectData';
import { GeometricPatternOverlay } from './ArchitecturalPatterns';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="cau-hoi-thuong-gap"
      className="py-20 bg-[#E6D5B8] text-[#3F2E1F] border-b border-[#CDB083] relative overflow-hidden"
    >
      <GeometricPatternOverlay variant="arch" tone="light" opacityClass="opacity-[0.17]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Giải Đáp Thắc Mắc Chuẩn Xác
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#3F2E1F] font-serif text-balance">
            Câu Hỏi Thường Gặp (FAQ) Về Khu Đô Thị Ara
          </h2>
          <p className="text-xs sm:text-sm text-[#66513D] mt-2">
            5 câu hỏi phổ biến nhất về vị trí, pháp lý, giá bán, chính sách vay và tiến độ bàn giao tại Khu Đô Thị Ara
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_LIST.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <article
                key={idx}
                className={`bg-[#FAF6EE] rounded-xl border transition-all ${
                  isOpen ? 'border-[#9A7340] shadow-md' : 'border-[#CDB083]/80 hover:border-[#9A7340]'
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-semibold text-[#3F2E1F] hover:text-[#78572F] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base leading-snug">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#9A7340] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#3F2E1F]' : ''
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  className={`px-4 sm:px-5 text-xs sm:text-sm text-[#66513D] leading-relaxed border-t border-[#CDB083]/50 ${
                    isOpen ? 'block pt-3 pb-5' : 'hidden'
                  }`}
                >
                  <p>{item.a}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
