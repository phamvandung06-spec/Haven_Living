import React from 'react';
import {
  MapPin,
  Compass,
  ArrowRight,
  Maximize2,
} from 'lucide-react';
import { MAP_IMAGES, PROJECT_DETAILS } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { GeometricPatternOverlay } from './ArchitecturalPatterns';

interface LocationProps {
  onOpenConsultModal: () => void;
  onOpenImageModal: (url: string, title: string, caption?: string) => void;
}

export const Location: React.FC<LocationProps> = ({ onOpenImageModal }) => {
  const routes = [
    {
      name: 'Tuyến ĐT741 Huyết Mạch',
      desc: 'Trục giao thương liên tỉnh kết nối xuyên suốt các vùng kinh tế trọng điểm và TP. Hồ Chí Minh.',
      status: 'Đang khai thác',
    },
    {
      name: 'Tuyến Đường Vành Đai 4',
      desc: 'Đại dự án liên kết vùng kinh tế trọng điểm phía Nam kết nối 5 tỉnh thành: Đồng Nai – Bình Dương – TP.HCM – Long An – Bà Rịa Vũng Tàu.',
      status: 'Trọng điểm quốc gia',
    },
  ];

  return (
    <section id="vi-tri" className="py-20 bg-[#E6D5B8] text-[#3F2E1F] relative overflow-hidden border-b border-[#CDB083]">
      <GeometricPatternOverlay variant="compass" tone="light" opacityClass="opacity-[0.18]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Tâm Điểm Kết Nối Hạ Tầng
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] tracking-tight font-serif text-balance leading-tight">
            Vị Trí Đắc Địa – Đón Đầu Làn Sóng Hạ Tầng Đột Phá
          </h2>
          <p className="mt-4 text-[#66513D] text-sm sm:text-base leading-relaxed text-balance">
            Tọa lạc tại vị trí chiến lược ngay cửa ngõ giao thương năng động của TP. Hồ Chí Minh,
            kết nối thông suốt đến các trung tâm đô thị hiện đại và các đại khu công nghiệp lớn.
          </p>
        </div>

        {/* Map & Key Advantages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-4">
          {/* Left Column: Location Map Image */}
          <div className="lg:col-span-7">
            <div className="relative rounded-xl overflow-hidden shadow-lg border border-[#CDB083] bg-[#FAF6EE] group">
              <SafeImage
                src={MAP_IMAGES.locationMap}
                alt="Sơ đồ vị trí kết nối giao thông Khu Đô Thị ARA"
                fallbackTitle="Sơ đồ vị trí dự án Khu Đô Thị ARA"
                aspectRatioClass="aspect-16/10"
                allowZoom={true}
                onZoom={() =>
                  onOpenImageModal(
                    MAP_IMAGES.locationMap,
                    'Sơ đồ vị trí Khu Đô Thị ARA',
                    'Vị trí chiến lược kết nối ĐT741 và Vành Đai 4'
                  )
                }
                className="w-full h-full object-cover"
              />

              <div className="p-4 bg-[#FAF6EE] border-t border-[#CDB083]/70 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#3F2E1F]">
                  <MapPin className="w-4 h-4 text-[#9A7340] shrink-0" />
                  <span className="font-semibold">TP. Hồ Chí Minh</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenImageModal(
                      MAP_IMAGES.locationMap,
                      'Sơ đồ vị trí Khu Đô Thị ARA',
                      'Vị trí chiến lược kết nối ĐT741 và Vành Đai 4'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3F2E1F] hover:bg-[#9A7340] text-xs font-semibold text-[#F4ECDD] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Xem bản đồ lớn</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Connection Narrative & Travel Time */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="p-6 rounded-xl bg-[#3F2E1F] text-[#F4ECDD] border border-[#CDB083]/50 shadow-md">
              <h3 className="text-xl font-serif font-semibold text-[#F4ECDD] mb-3 flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#D6B56A]" />
                <span>Giao Lộ Vàng Kết Nối Huyết Mạch</span>
              </h3>
              <p className="text-sm text-[#E6D5B8] leading-relaxed mb-4">
                Từ Khu Đô Thị ARA, cư dân dễ dàng di chuyển nhanh chóng đến <strong className="text-[#F4ECDD]">Thành phố Mới</strong> và các trung tâm thương mại, dịch vụ, y tế hàng đầu vùng kinh tế phía Nam.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#CDB083]/25">
                <div className="flex flex-col">
                  <span className="text-xs text-[#D6B56A] font-semibold uppercase tracking-wider">Đến TP Mới</span>
                  <span className="text-2xl font-serif font-semibold text-[#F4ECDD] tabular-nums">~8 Phút</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-[#D6B56A] font-semibold uppercase tracking-wider">Đến KCN VSIP 2</span>
                  <span className="text-2xl font-serif font-semibold text-[#F4ECDD] tabular-nums">~5 Phút</span>
                </div>
              </div>
            </div>

            {/* Strategic Routes Cards */}
            <div className="flex flex-col gap-3">
              {routes.map((route, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-[#FAF6EE] border border-[#CDB083]/80 hover:border-[#9A7340] hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm font-bold text-[#3F2E1F]">{route.name}</h4>
                    <span className="text-[11px] text-[#9A7340] font-semibold uppercase tracking-wider shrink-0">
                      {route.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#66513D] leading-relaxed">{route.desc}</p>
                </div>
              ))}
            </div>

            <a
              href={PROJECT_DETAILS.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full text-sm font-semibold bg-[#3F2E1F] hover:bg-[#9A7340] text-[#F4ECDD] transition-colors shadow-md cursor-pointer"
            >
              <span>Đăng Ký Đón Xe Tham Quan Vị Trí Thực Tế</span>
              <ArrowRight className="w-4 h-4 text-[#D6B56A]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
