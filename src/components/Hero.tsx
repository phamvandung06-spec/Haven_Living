import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ShieldCheck,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROJECT_DETAILS, GALLERY_ITEMS } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { trackSeoEvent } from '../utils/analytics';

interface HeroProps {
  onOpenConsultModal: () => void;
  onOpenImageModal: (url: string, title: string, caption?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenImageModal }) => {
  // Use first 5 prominent render images for the hero slider
  const heroSlides = GALLERY_ITEMS.slice(0, 5);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Auto-slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const currentSlide = heroSlides[currentSlideIndex];

  return (
    <section id="du-an-ara" className="relative min-h-screen bg-[#3F2E1F] text-[#F4ECDD] flex flex-col justify-between pt-24 pb-12 overflow-hidden">
      {/* Background Image Carousel with Warm Earth-Bronze Scrim (theara.vn) */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlideIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <SafeImage
              src={slide.url}
              alt={slide.alt}
              fallbackTitle={slide.title}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : undefined}
              width={slide.width}
              height={slide.height}
              className="w-full h-full object-cover scale-105 transition-transform duration-10000"
            />
            {/* Warm deep earth & bronze architectural scrims */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#2C1F14]/90 via-[#3F2E1F]/75 to-[#3F2E1F]/50"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1F14]/95 via-transparent to-[#2C1F14]/35"></div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Value Proposition & Headlines */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B56A]">
              Kiến Tạo Giá Trị Sống
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-semibold tracking-tight text-[#F4ECDD] leading-[1.08] font-serif text-balance drop-shadow-sm">
              Khu Đô Thị{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4ECDD] via-[#D6B56A] to-[#CDB083]">
                ARA Bình Minh
              </span>
              <span className="sr-only"> – </span>
              <span className="block mt-2.5 text-xl sm:text-2xl md:text-[28px] font-medium text-[#E6D5B8] tracking-normal leading-snug">
                Chánh Phú Hòa, TP.HCM
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#F4ECDD]/90 max-w-2xl leading-relaxed text-balance">
              Kiến tạo chuẩn sống xanh bền vững giữa trung tâm kết nối giao thương sầm uất.
              Quy hoạch đồng bộ <strong className="text-[#D6B56A]">19,3 ha</strong> với <strong className="text-[#D6B56A]">1.305 sản phẩm</strong> nhà phố hoàn thiện
              1 trệt 2 lầu, hạ tầng điện âm hiện đại với mức giá dự kiến chỉ từ <strong className="text-[#D6B56A]">2,5 Tỷ đồng</strong>.
            </p>

            {/* Location highlight */}
            <div className="flex items-center gap-2 text-[#E6D5B8] text-sm font-medium">
              <MapPin className="w-4 h-4 text-[#D6B56A] shrink-0" />
              <span>{PROJECT_DETAILS.shortLocation}</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                onClick={() => trackSeoEvent('click_hotline', { source_section: 'hero' })}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-[#9A7340] via-[#B88D4F] to-[#9A7340] text-[#FAF6EE] shadow-xl shadow-black/30 hover:brightness-110 transition-all hover:-translate-y-0.5 cursor-pointer border border-[#D6B56A]/40"
                title="Gọi Hotline tư vấn dự án trực tiếp"
              >
                <Phone className="w-4 h-4 text-[#F4ECDD]" />
                <span className="tabular-nums">Hotline: {PROJECT_DETAILS.hotlineDisplay}</span>
              </a>
            </div>

            {/* Legal trust note */}
            <div className="flex items-center gap-2.5 text-xs text-[#E6D5B8]/85 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#D6B56A] shrink-0" />
              <span>Tên pháp lý: Khu nhà ở Bình Minh · Định hướng sổ hồng lâu dài</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Card with Slider Controls */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden shadow-2xl border border-[#CDB083]/40 bg-[#2C1F14] group transition-all duration-300 hover:border-[#D6B56A]">
              <SafeImage
                src={currentSlide.url}
                alt={currentSlide.alt}
                fallbackTitle={currentSlide.title}
                loading="eager"
                width={currentSlide.width}
                height={currentSlide.height}
                aspectRatioClass="aspect-4/3"
                className="w-full h-80 sm:h-96 object-cover"
              />

              {/* Zoom full button */}
              <button
                type="button"
                onClick={() => onOpenImageModal(currentSlide.url, currentSlide.title)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-[#2C1F14]/75 hover:bg-[#9A7340] text-[#F4ECDD] backdrop-blur-md transition-colors shadow-md border border-[#CDB083]/30"
                title="Phóng to ảnh"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Slider prev/next controls */}
              <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 flex justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentSlideIndex((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))
                  }
                  className="p-2.5 rounded-full bg-[#2C1F14]/80 hover:bg-[#9A7340] text-[#F4ECDD] pointer-events-auto backdrop-blur-md transition-colors border border-[#CDB083]/30"
                  aria-label="Ảnh trước"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length)}
                  className="p-2.5 rounded-full bg-[#2C1F14]/80 hover:bg-[#9A7340] text-[#F4ECDD] pointer-events-auto backdrop-blur-md transition-colors border border-[#CDB083]/30"
                  aria-label="Ảnh tiếp theo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Thumbnail Navigation Strip */}
            <div className="grid grid-cols-5 gap-2">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentSlideIndex(idx)}
                  className={`relative rounded-lg overflow-hidden h-14 border transition-all duration-300 ${
                    idx === currentSlideIndex
                      ? 'border-[#D6B56A] ring-2 ring-[#D6B56A]/60 shadow-md opacity-100'
                      : 'border-[#CDB083]/30 opacity-65 hover:opacity-100'
                  }`}
                  aria-label={`Xem ảnh ${idx + 1}`}
                >
                  <SafeImage
                    src={slide.url}
                    alt={`${slide.title} - Góc nhìn ${idx + 1} Khu Đô Thị Ara`}
                    fallbackTitle={`Góc ${idx + 1}`}
                    aspectRatioClass="h-full"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-width KPI Strip below Hero Split — theara.vn Travertine / Sand Luxury Bar */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-6">
        <div className="bg-[#F4ECDD] rounded-xl p-6 sm:p-8 shadow-2xl border border-[#CDB083] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 text-[#3F2E1F]">
          {/* Column 1: 19,3 ha */}
          <div className="flex flex-col lg:border-r border-[#CDB083]/70 lg:pr-8 hover:-translate-y-0.5 transition-transform duration-300">
            <span className="text-3xl sm:text-4xl font-semibold text-[#3F2E1F] font-serif tracking-tight tabular-nums">
              19,3 ha
            </span>
            <span className="text-xs font-semibold text-[#3F2E1F] mt-2 uppercase tracking-[0.1em]">
              QUY MÔ QUY HOẠCH
            </span>
            <span className="text-xs text-[#66513D] mt-1">Tổng diện tích 193.319m²</span>
          </div>

          {/* Column 2: 1.305 */}
          <div className="flex flex-col lg:border-r border-[#CDB083]/70 lg:px-8 hover:-translate-y-0.5 transition-transform duration-300">
            <span className="text-3xl sm:text-4xl font-semibold text-[#3F2E1F] font-serif tracking-tight tabular-nums">
              1.305
            </span>
            <span className="text-xs font-semibold text-[#3F2E1F] mt-2 uppercase tracking-[0.1em]">
              SẢN PHẨM ĐÔ THỊ
            </span>
            <span className="text-xs text-[#66513D] mt-1">Nhà phố & Shophouse thương mại</span>
          </div>

          {/* Column 3: Chỉ 2,5 Tỷ */}
          <div className="flex flex-col lg:border-r border-[#CDB083]/70 lg:px-8 hover:-translate-y-0.5 transition-transform duration-300">
            <span className="text-3xl sm:text-4xl font-semibold text-[#9A7340] font-serif tracking-tight tabular-nums">
              Chỉ 2,5 Tỷ
            </span>
            <span className="text-xs font-semibold text-[#3F2E1F] mt-2 uppercase tracking-[0.1em]">
              GIÁ BÁN DỰ KIẾN
            </span>
            <span className="text-xs text-[#66513D] mt-1">Nhà 1 trệt 2 lầu hoàn thiện</span>
          </div>

          {/* Column 4: 310 */}
          <div className="flex flex-col lg:pl-8 hover:-translate-y-0.5 transition-transform duration-300">
            <span className="text-3xl sm:text-4xl font-semibold text-[#3F2E1F] font-serif tracking-tight tabular-nums">
              310
            </span>
            <span className="text-xs font-semibold text-[#3F2E1F] mt-2 uppercase tracking-[0.1em]">
              NHÀ Ở XÃ HỘI
            </span>
            <span className="text-xs text-[#66513D] mt-1">Nhà ở xã hội thấp tầng</span>
          </div>
        </div>
      </div>
    </section>
  );
};
