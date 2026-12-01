import React from 'react';
import { Maximize2, Car } from 'lucide-react';
import { ACTUAL_PROGRESS_PHOTOS, PROJECT_DETAILS } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { trackSeoEvent } from '../utils/analytics';

interface ActualProgressProps {
  onOpenConsultModal: () => void;
  onOpenImageModal: (url: string, title: string, caption?: string) => void;
}

export const ActualProgress: React.FC<ActualProgressProps> = ({
  onOpenImageModal,
}) => {
  return (
    <section id="tien-do" className="py-20 bg-[#F4ECDD] text-[#3F2E1F] relative overflow-hidden border-b border-[#CDB083]/60">
      <div className="absolute inset-0 ara-lattice-bg opacity-40 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + AI Overview Direct Answer */}
        <div className="max-w-4xl mx-auto text-center mb-14">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Thực Tế Công Trường &amp; Hạ Tầng Hoàn Thiện
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] tracking-tight font-serif text-balance leading-tight">
            Tiến Độ Xây Dựng Thực Tế Tại Khu Đô Thị ARA Hiện Nay Ra Sao?
          </h2>
          <p className="mt-5 text-[#4A3726] text-sm sm:text-base leading-relaxed bg-[#FAF6EE] border border-[#CDB083]/80 rounded-xl p-5 text-left shadow-xs">
            <strong className="text-[#3F2E1F]">Tiến độ Khu Đô Thị ARA Bình Minh năm 2026</strong> ghi nhận hạ tầng kỹ thuật điện âm, nước máy tiêu chuẩn đô thị, đường trải nhựa rộng 12m – 22m, vỉa hè lát đá và công viên cây xanh đã hiện hữu tại thực địa. Các dãy nhà phố 1 trệt 2 lầu đang được triển khai thi công theo phân kỳ, dự kiến bàn giao từ Quý IV/2026 – 2027.
          </p>
        </div>

        {/* Real photo grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {ACTUAL_PROGRESS_PHOTOS.map((photo) => (
            <figure
              key={photo.id}
              onClick={() => onOpenImageModal(photo.url, photo.title, photo.desc)}
              className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-[#CDB083] bg-[#2C1F14] aspect-16/10 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-[#9A7340]"
            >
              <SafeImage
                src={photo.url}
                alt={photo.alt}
                fallbackTitle={photo.title}
                aspectRatioClass="aspect-16/10"
                width={1200}
                height={750}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#2C1F14]/80 text-[#F4ECDD] text-[10px] font-semibold border border-[#D6B56A]/40">
                Ảnh thực tế
              </span>

              {/* Zoom icon on hover */}
              <div className="absolute inset-0 bg-[#2C1F14]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <span className="p-3.5 rounded-full bg-[#3F2E1F] hover:bg-[#9A7340] text-[#F4ECDD] shadow-xl border border-[#D6B56A]/50 transition-transform transform group-hover:scale-110">
                  <Maximize2 className="w-5 h-5" />
                </span>
              </div>
            </figure>
          ))}
        </div>

        {/* Free Tour CTA */}
        <div className="text-center pt-2">
          <a
            href={PROJECT_DETAILS.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackSeoEvent('click_zalo', { placement: 'actual_progress_site_visit' })}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#3F2E1F] hover:bg-[#9A7340] text-[#F4ECDD] rounded-full text-xs sm:text-sm font-semibold transition-colors shadow-md cursor-pointer"
          >
            <Car className="w-4 h-4 text-[#D6B56A]" />
            <span>Đăng Ký Xe Đưa Đón Tham Quan Thực Tế Miễn Phí</span>
          </a>
        </div>
      </div>
    </section>
  );
};
