import React from 'react';
import { Maximize2 } from 'lucide-react';
import { MAP_IMAGES } from '../data/projectData';
import { SafeImage } from './SafeImage';

interface MasterPlanProps {
  onOpenConsultModal: () => void;
  onOpenImageModal: (url: string, title: string, caption?: string) => void;
}

export const MasterPlan: React.FC<MasterPlanProps> = ({ onOpenConsultModal, onOpenImageModal }) => {
  return (
    <section id="mat-bang" className="py-20 bg-gradient-to-b from-[#2C1F14] via-[#3F2E1F] to-[#2C1F14] text-[#F4ECDD] relative overflow-hidden">
      <div className="absolute inset-0 ara-lattice-dark opacity-60 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#D6B56A] uppercase mb-3">
            Mặt Bằng & Thiết Kế Kiến Trúc
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F4ECDD] tracking-tight font-serif text-balance leading-tight">
            Mặt Bằng Tổng Thể Khu Đô Thị ARA
          </h2>
          <p className="mt-4 text-[#E6D5B8] text-sm sm:text-base leading-relaxed text-balance">
            Quy hoạch 19,3 ha với 1.305 sản phẩm thông thoáng, hạ tầng giao thông 12m – 22m kết nối bàn cờ.
            Không gian sống cân bằng tuyệt đối giữa mật độ xây dựng và mảng xanh thiên nhiên.
          </p>
        </div>

        {/* Master Plan Map Card */}
        <div className="rounded-xl overflow-hidden shadow-2xl border border-[#CDB083]/45 bg-[#2C1F14] group">
          <div className="relative">
            <SafeImage
              src={MAP_IMAGES.masterPlan}
              alt="Mặt bằng phân lô quy hoạch Khu Đô Thị ARA"
              fallbackTitle="Sơ đồ mặt bằng Khu Đô Thị ARA"
              aspectRatioClass="aspect-16/10"
              allowZoom={true}
              onZoom={() =>
                onOpenImageModal(
                  MAP_IMAGES.masterPlan,
                  'Sơ đồ phân lô Khu Đô Thị ARA (19,3 ha)',
                  'Chi tiết phân khu nhà phố liền kề, shophouse thương mại và tiện ích công viên'
                )
              }
              className="w-full h-auto max-h-[650px] object-contain bg-[#2C1F14]"
            />

            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onOpenImageModal(
                    MAP_IMAGES.masterPlan,
                    'Sơ đồ phân lô Khu Đô Thị ARA (19,3 ha)',
                    'Chi tiết phân khu nhà phố liền kề, shophouse thương mại và tiện ích công viên'
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3F2E1F]/90 hover:bg-[#9A7340] text-[#F4ECDD] backdrop-blur-md text-xs font-semibold shadow-lg transition-colors cursor-pointer border border-[#CDB083]/40"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Phóng to sơ đồ</span>
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-6 bg-[#3F2E1F] border-t border-[#CDB083]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-lg font-serif font-semibold text-[#F4ECDD]">Sơ Đồ Phân Lô Khu Đô Thị ARA</h4>
              <p className="text-xs text-[#E6D5B8] mt-0.5">
                Quy mô 19,3 ha · 1.305 sản phẩm · Trục đường nội bộ 12m – 22m trải nhựa hoàn thiện điện âm
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenConsultModal}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#9A7340] via-[#B88D4F] to-[#9A7340] hover:brightness-110 text-[#FAF6EE] font-semibold text-xs rounded-full shadow-lg transition-all shrink-0 cursor-pointer border border-[#D6B56A]/35"
            >
              <span>Liên Hệ Chọn Vị Trí Đẹp Nhất</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
