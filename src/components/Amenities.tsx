import React, { useState } from 'react';
import {
  Trees,
  ShoppingBag,
  GraduationCap,
  ShieldCheck,
  HeartPulse,
  Sparkles,
  Clock,
  Maximize2,
} from 'lucide-react';
import { CONNECTIVITY_MILESTONES, MAP_IMAGES } from '../data/projectData';
import { SafeImage } from './SafeImage';

interface AmenitiesProps {
  onOpenConsultModal: () => void;
  onOpenImageModal: (url: string, title: string, caption?: string) => void;
}

export const Amenities: React.FC<AmenitiesProps> = ({ onOpenImageModal }) => {
  const [activeTab, setActiveTab] = useState<'external' | 'internal'>('external');

  const internalAmenities = [
    {
      title: 'Công Viên Sinh Thái Trung Tâm',
      desc: 'Lá phổi xanh điều hòa không khí với thảm cỏ mềm mại, đài phun nước và hàng cây cổ thụ rợp bóng.',
      icon: Trees,
    },
    {
      title: 'Đại Lộ Thương Mại Shophouse',
      desc: 'Tuyến phố mua sắm, cà phê ngoài trời và dịch vụ tiện ích phục vụ mọi nhu cầu thường nhật của cư dân.',
      icon: ShoppingBag,
    },
    {
      title: 'Khu Vui Chơi Trẻ Em Kid Paradise',
      desc: 'Không gian vận động ngoài trời an toàn, sáng tạo, giúp các bé thỏa sức vui đùa và phát triển toàn diện.',
      icon: Sparkles,
    },
    {
      title: 'Sân Thể Thao Đa Năng & Fitness',
      desc: 'Khu rèn luyện thể chất với các dụng cụ tập gym ngoài trời, sân cầu lông và đường dạo bộ ven công viên.',
      icon: HeartPulse,
    },
    {
      title: 'Trường Mầm Non Nội Khu',
      desc: 'Môi trường giáo dục đầu đời chuẩn mực ngay cạnh nhà, phụ huynh hoàn toàn an tâm gửi gắm con em.',
      icon: GraduationCap,
    },
    {
      title: 'Hạ Tầng Điện Âm & An Ninh 24/7',
      desc: '100% hệ thống dây điện ngầm, camera an ninh giám sát toàn khu cùng đội ngũ bảo vệ chuyên nghiệp ngày đêm.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="tien-ich" className="py-20 bg-[#F4ECDD] text-[#3F2E1F] relative overflow-hidden border-b border-[#CDB083]/60">
      <div className="absolute inset-0 ara-lattice-bg opacity-40 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + AI Overview Direct Answer */}
        <div className="max-w-4xl mx-auto text-center mb-14">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Hệ Thống Tiện Ích Nội Khu &amp; Ngoại Khu
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] tracking-tight font-serif text-balance leading-tight">
            Tiện Ích Khu Đô Thị Ara Có Gì Nổi Bật?
          </h2>
          <p className="mt-5 text-[#4A3726] text-sm sm:text-base leading-relaxed bg-[#FAF6EE] border border-[#CDB083]/80 rounded-xl p-5 text-left shadow-xs">
            <strong className="text-[#3F2E1F]">Hệ thống tiện ích Khu Đô Thị Ara</strong> tích hợp trọn vẹn mô hình đô thị xanh khép kín với công viên sinh thái trung tâm, đại lộ shophouse thương mại, trường mầm non nội khu, khu vui chơi trẻ em, sân thể thao đa năng và hạ tầng điện âm an ninh 24/7. Chỉ 3 – 8 phút di chuyển kết nối ngay KCN VSIP 2, Thành phố Mới, AEON Mall và bệnh viện lớn.
          </p>

          {/* Interactive Toggle Tabs */}
          <div className="inline-flex p-1 bg-[#E6D5B8] rounded-full mt-8 border border-[#CDB083]">
            <button
              type="button"
              onClick={() => setActiveTab('external')}
              className={`px-6 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'external'
                  ? 'bg-[#3F2E1F] text-[#F4ECDD] shadow-sm'
                  : 'text-[#66513D] hover:text-[#3F2E1F]'
              }`}
            >
              Liên Kết Vùng (3 - 8 Phút)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('internal')}
              className={`px-6 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'internal'
                  ? 'bg-[#3F2E1F] text-[#F4ECDD] shadow-sm'
                  : 'text-[#66513D] hover:text-[#3F2E1F]'
              }`}
            >
              Tiện Ích Sinh Thái Nội Khu
            </button>
          </div>
        </div>

        {/* Tab 1: External Connectivity */}
        {activeTab === 'external' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Map Diagram */}
            <div className="lg:col-span-7">
              <div className="relative rounded-xl overflow-hidden shadow-lg border border-[#CDB083] bg-[#FAF6EE] group">
                <SafeImage
                  src={MAP_IMAGES.amenitiesMap}
                  alt="Sơ đồ liên kết tiện ích ngoại khu quanh Khu Đô Thị ARA Bình Minh"
                  fallbackTitle="Sơ đồ liên kết tiện ích Khu Đô Thị ARA Bình Minh"
                  aspectRatioClass="aspect-4/3"
                  width={1200}
                  height={900}
                  allowZoom={true}
                  onZoom={() =>
                    onOpenImageModal(
                      MAP_IMAGES.amenitiesMap,
                      'Sơ đồ liên kết tiện ích khu vực',
                      'Kết nối nhanh chóng 3 - 8 phút đến toàn bộ trung tâm tiện ích hàng đầu'
                    )
                  }
                  className="w-full h-full object-contain bg-[#FAF6EE]"
                />

                <div className="p-4 bg-[#FAF6EE] border-t border-[#CDB083]/60 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#3F2E1F]">
                    Bản đồ liên kết tiện ích vệ tinh 3 - 8 phút
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenImageModal(
                        MAP_IMAGES.amenitiesMap,
                        'Sơ đồ liên kết tiện ích khu vực',
                        'Kết nối nhanh chóng 3 - 8 phút đến toàn bộ trung tâm tiện ích hàng đầu'
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A7340] hover:text-[#3F2E1F] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Xem toàn cảnh</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Step-by-Step Milestones */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {CONNECTIVITY_MILESTONES.map((item, index) => (
                <div
                  key={index}
                  className="group p-4 bg-[#FAF6EE] rounded-xl border border-[#CDB083]/70 shadow-xs hover:border-[#9A7340] hover:bg-[#E6D5B8]/40 hover:shadow-md transition-all duration-200 flex items-start gap-3.5"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#E6D5B8] text-[#3F2E1F] group-hover:bg-[#3F2E1F] group-hover:text-[#D6B56A] transition-colors flex flex-col items-center justify-center shrink-0 border border-[#CDB083]/70">
                    <Clock className="w-3.5 h-3.5 mb-0.5" />
                    <span className="text-[11px] font-bold leading-none tabular-nums">{item.time}</span>
                  </div>

                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-[#3F2E1F] group-hover:text-[#78572F] transition-colors leading-snug">
                      {item.place}
                    </h4>
                    <p className="text-xs text-[#66513D] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Internal Eco Living Amenities */}
        {activeTab === 'internal' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internalAmenities.map((amenity, idx) => {
              const IconComp = amenity.icon;
              return (
                <div
                  key={idx}
                  className="p-6 bg-[#FAF6EE] rounded-xl border border-[#CDB083]/70 shadow-sm hover:border-[#9A7340] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-[#F4ECDD] border border-[#CDB083]/70 text-[#9A7340] flex items-center justify-center mb-4 group-hover:bg-[#3F2E1F] group-hover:text-[#D6B56A] transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h4 className="text-xl font-serif font-semibold text-[#3F2E1F] group-hover:text-[#78572F] transition-colors mb-2">
                      {amenity.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#66513D] leading-relaxed">
                      {amenity.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#CDB083]/50 flex items-center text-xs font-semibold text-[#9A7340]">
                    <span>Chuẩn sinh thái xanh</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
