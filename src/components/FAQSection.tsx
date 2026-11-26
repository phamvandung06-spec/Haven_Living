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
    <section className="py-20 bg-[#E6D5B8] text-[#3F2E1F] border-b border-[#CDB083] relative overflow-hidden">
      <GeometricPatternOverlay variant="arch" tone="light" opacityClass="opacity-[0.17]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Giải Đáp Thắc Mắc
          </span>
          <h3 className="text-3xl sm:text-4xl font-semibold text-[#3F2E1F] font-serif text-balance">
            Câu Hỏi Thường Gặp Về Khu Đô Thị ARA
          </h3>
          <p className="text-xs sm:text-sm text-[#66513D] mt-2">
            Những thông tin cốt lõi khách hàng thường quan tâm trước khi quyết định đầu tư
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_LIST.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-[#FAF6EE] rounded-xl border transition-all ${
                  isOpen ? 'border-[#9A7340] shadow-md' : 'border-[#CDB083]/80 hover:border-[#9A7340]'
                }`}
              >
                <button
                  type="button"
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

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-[#66513D] leading-relaxed border-t border-[#CDB083]/50 pt-3">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
