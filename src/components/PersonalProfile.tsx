import React from 'react';
import {
  Phone,
  MessageCircle,
  Award,
  Target,
  ShieldCheck,
  Quote,
  CheckCircle2,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import { PROJECT_DETAILS } from '../data/projectData';
import { GeometricPatternOverlay } from './ArchitecturalPatterns';
import { trackSeoEvent } from '../utils/analytics';

interface PersonalProfileProps {
  onOpenConsultModal: () => void;
}

export const PersonalProfile: React.FC<PersonalProfileProps> = () => {
  return (
    <section id="chuyen-gia" className="text-[#F4ECDD] relative overflow-hidden">
      {/* ========================================================
          PHẦN 1: HỒ SƠ CHUYÊN GIA
          Concept màu theara.vn: Nâu đất sâu (#3F2E1F) & Đồng Champagne (#D6B56A / #9A7340)
      ======================================================== */}
      <div className="relative pt-28 pb-16 overflow-hidden border-b border-[#CDB083]/25 bg-gradient-to-br from-[#2C1F14] via-[#3F2E1F] to-[#2C1F14]">
        {/* Subtle architectural geometric lattice & warm champagne glow */}
        <GeometricPatternOverlay variant="lattice" tone="dark" opacityClass="opacity-[0.14]" />
        <div className="absolute -top-24 right-1/4 w-[460px] h-[460px] rounded-full bg-[#9A7340]/15 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-[#D6B56A]/10 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Executive Personal Brand Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Cutout Portrait Column - Chân dung tách nền không khung */}
            <div className="lg:col-span-5 flex justify-center items-end relative">
              <div className="relative group max-w-sm sm:max-w-md w-full flex justify-center">
                {/* Warm champagne-bronze backlight glow behind cutout figure */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-80 h-72 sm:h-80 bg-gradient-to-tr from-[#D6B56A]/25 via-[#9A7340]/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10"></div>

                {/* Cutout portrait */}
                <div className="relative z-10 w-full flex justify-center">
                  <img
                    src="/images/chuyen-gia-tu-van-ara-pham-van-dung.webp"
                    alt="Phạm Văn Dũng - Phó Phòng Kinh Doanh chuyên gia tư vấn dự án Khu Đô Thị ARA Bình Minh"
                    width={400}
                    height={500}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full max-w-[340px] sm:max-w-[400px] h-auto object-contain filter drop-shadow-[0_20px_35px_rgba(20,12,6,0.65)] hover:scale-[1.02] transition-transform duration-500"
                  />

                  {/* Floating glass credential badge */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 sm:left-2 sm:translate-x-0 bg-[#2C1F14]/95 backdrop-blur-md border border-[#CDB083]/50 px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-3 whitespace-nowrap z-20">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D6B56A] to-[#9A7340] text-[#2C1F14] flex items-center justify-center shrink-0 shadow-md">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-[#D6B56A] uppercase tracking-[0.12em]">
                        Chuyên Gia Tư Vấn Thực Chiến
                      </div>
                      <p className="text-[11px] text-[#E6D5B8] font-medium">Bất động sản Bình Dương & Vùng ven</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Info & Philosophy Column */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="text-xs font-semibold tracking-[0.18em] text-[#D6B56A] uppercase">
                Hồ Sơ Chuyên Gia Đồng Hành Cùng Bạn
              </div>

              <div>
                <p className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight font-serif text-[#F4ECDD] leading-tight">
                  PHẠM VĂN DŨNG
                </p>
                <p className="text-base sm:text-lg text-[#D6B56A] font-medium mt-2 flex items-center gap-3">
                  <span className="w-8 h-px bg-[#D6B56A]"></span>
                  <span>Phó Phòng Kinh Doanh – Khu đô thị ARA</span>
                </p>
              </div>

              {/* Philosophy Card */}
              <div className="relative p-6 sm:p-7 rounded-xl bg-[#2C1F14]/75 border border-[#CDB083]/35 shadow-xl backdrop-blur-md">
                <Quote className="w-9 h-9 text-[#D6B56A]/25 absolute top-4 right-4" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B56A] mb-2">
                  Triết Lý Kinh Doanh
                </p>
                <blockquote className="text-lg sm:text-xl md:text-2xl font-serif font-medium text-[#F4ECDD] italic leading-relaxed">
                  “Thành công trong kinh doanh là sự kết hợp giữa đam mê và sự kiên trì không ngừng nghỉ.”
                </blockquote>
              </div>

              {/* Credibility Key Metrics */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#2C1F14]/65 border border-[#CDB083]/30 rounded-xl p-3.5 text-center">
                  <div className="text-2xl sm:text-3xl font-semibold text-[#D6B56A] font-serif tabular-nums">5+</div>
                  <div className="text-[11px] text-[#E6D5B8] font-medium mt-0.5">Năm Kinh Nghiệm</div>
                </div>
                <div className="bg-[#2C1F14]/65 border border-[#CDB083]/30 rounded-xl p-3.5 text-center">
                  <div className="text-2xl sm:text-3xl font-semibold text-[#D6B56A] font-serif tabular-nums">230+</div>
                  <div className="text-[11px] text-[#E6D5B8] font-medium mt-0.5">Khách Hàng Đồng Hành</div>
                </div>
                <div className="bg-[#2C1F14]/65 border border-[#CDB083]/30 rounded-xl p-3.5 text-center">
                  <div className="text-2xl sm:text-3xl font-semibold text-[#D6B56A] font-serif tabular-nums">15+</div>
                  <div className="text-[11px] text-[#E6D5B8] font-medium mt-0.5">Dự Án Phân Phối</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                  onClick={() => trackSeoEvent('click_hotline', { source_section: 'personal_profile' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#9A7340] via-[#B88D4F] to-[#9A7340] text-[#FAF6EE] shadow-lg shadow-black/25 transition-all hover:brightness-110"
                >
                  <Phone className="w-4 h-4 text-[#F4ECDD]" />
                  <span className="tabular-nums">Gọi Trực Tiếp: {PROJECT_DETAILS.hotlineDisplay}</span>
                </a>

                <a
                  href={PROJECT_DETAILS.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSeoEvent('click_zalo', { source_section: 'personal_profile' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider bg-[#2C1F14] hover:bg-[#4A3522] text-[#F4ECDD] border border-[#CDB083]/50 shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D6B56A]" />
                  <span>Chat Zalo</span>
                </a>

                <a
                  href={PROJECT_DETAILS.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSeoEvent('click_zalo', { source_section: 'personal_profile_consult' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider bg-[#F4ECDD]/10 hover:bg-[#F4ECDD]/20 text-[#F4ECDD] border border-[#F4ECDD]/30 transition-colors cursor-pointer"
                >
                  <span>Nhận Tư Vấn Trực Tiếp</span>
                  <ArrowRight className="w-4 h-4 text-[#D6B56A]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          PHẦN 2: LĨNH VỰC CHUYÊN MÔN
          Nền Travertine ấm (#E6D5B8) tạo độ tương phản thanh lịch chuẩn theara.vn
      ======================================================== */}
      <div id="linh-vuc-chuyen-mon" className="relative py-20 bg-[#E6D5B8] text-[#3F2E1F] overflow-hidden border-b border-[#CDB083]">
        <GeometricPatternOverlay variant="arch" tone="light" opacityClass="opacity-[0.16]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
              Năng Lực & Giá Trị Cốt Lõi
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] font-serif tracking-tight text-balance">
              Lĩnh Vực Chuyên Môn
            </h2>
            <p className="mt-3 text-[#66513D] text-sm sm:text-base font-normal">
              Chuyên gia tư vấn đầu tư & Marketing bất động sản Bình Dương
            </p>
          </div>

          {/* 3 Clean Ivory Cards on Travertine Canvas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Chuyên môn */}
            <div className="bg-[#FAF6EE] rounded-xl p-6 sm:p-7 border border-[#CDB083]/70 shadow-sm hover:border-[#9A7340] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#F4ECDD] border border-[#CDB083]/70 text-[#9A7340] flex items-center justify-center mb-5 group-hover:bg-[#3F2E1F] group-hover:text-[#D6B56A] transition-colors">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#3F2E1F] mb-3 group-hover:text-[#78572F] transition-colors">
                  Chuyên Môn
                </h3>
                <p className="text-xs sm:text-sm text-[#66513D] leading-relaxed">
                  Tư vấn đầu tư, an cư; triển khai Marketing thực chiến; quản trị và đào tạo đội ngũ kinh doanh.
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-[#CDB083]/50 flex items-center gap-2 text-xs font-semibold text-[#78572F]">
                <CheckCircle2 className="w-4 h-4 text-[#9A7340] shrink-0" />
                <span>Giải pháp toàn diện & chuyên sâu</span>
              </div>
            </div>

            {/* Card 2: Thành tựu */}
            <div className="bg-[#FAF6EE] rounded-xl p-6 sm:p-7 border border-[#CDB083]/70 shadow-sm hover:border-[#9A7340] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#F4ECDD] border border-[#CDB083]/70 text-[#9A7340] flex items-center justify-center mb-5 group-hover:bg-[#3F2E1F] group-hover:text-[#D6B56A] transition-colors">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#3F2E1F] mb-3 group-hover:text-[#78572F] transition-colors">
                  Thành Tựu
                </h3>
                <p className="text-xs sm:text-sm text-[#66513D] leading-relaxed">
                  5 năm kinh nghiệm, đồng hành cùng hơn 230 khách hàng, phân phối thành công 15 dự án cùng Địa ốc Á Châu.
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-[#CDB083]/50 flex items-center gap-2 text-xs font-semibold text-[#78572F]">
                <CheckCircle2 className="w-4 h-4 text-[#9A7340] shrink-0" />
                <span>5 năm · 230+ khách hàng · 15 dự án</span>
              </div>
            </div>

            {/* Card 3: Cam kết */}
            <div className="bg-[#FAF6EE] rounded-xl p-6 sm:p-7 border border-[#CDB083]/70 shadow-sm hover:border-[#9A7340] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#F4ECDD] border border-[#CDB083]/70 text-[#9A7340] flex items-center justify-center mb-5 group-hover:bg-[#3F2E1F] group-hover:text-[#D6B56A] transition-colors">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#3F2E1F] mb-3 group-hover:text-[#78572F] transition-colors">
                  Cam Kết
                </h3>
                <p className="text-xs sm:text-sm text-[#66513D] leading-relaxed">
                  Minh bạch thông tin, tối ưu giải pháp tài chính và đồng hành cùng khách hàng trong suốt hành trình sở hữu, đầu tư và gia tăng giá trị bất động sản.
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-[#CDB083]/50 flex items-center gap-2 text-xs font-semibold text-[#78572F]">
                <CheckCircle2 className="w-4 h-4 text-[#9A7340] shrink-0" />
                <span>Minh bạch · Tối ưu · Đồng hành trọn đời</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
