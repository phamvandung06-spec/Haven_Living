import React from 'react';
import {
  Building2,
  MapPin,
  CheckCircle2,
  Compass,
  TrendingUp,
  Home,
  Sparkles,
} from 'lucide-react';
import { PROJECT_DETAILS, CORE_PILLARS, MAP_IMAGES } from '../data/projectData';
import { SafeImage } from './SafeImage';

interface OverviewProps {
  onOpenConsultModal: () => void;
  onOpenImageModal: (url: string, title: string, caption?: string) => void;
}

export const Overview: React.FC<OverviewProps> = ({ onOpenImageModal }) => {
  const specs = [
    { label: 'Tên thương mại', value: PROJECT_DETAILS.name, highlight: true },
    { label: 'Tên pháp lý quy hoạch', value: PROJECT_DETAILS.legalName },
    { label: 'Chủ đầu tư', value: PROJECT_DETAILS.developer },
    { label: 'Vị trí tọa lạc', value: PROJECT_DETAILS.location },
    { label: 'Tổng quy mô', value: PROJECT_DETAILS.scale },
    { label: 'Số lượng sản phẩm', value: PROJECT_DETAILS.totalProducts },
    { label: 'Loại hình sản phẩm', value: PROJECT_DETAILS.productTypes },
    { label: 'Diện tích phân lô', value: PROJECT_DETAILS.landArea },
    { label: 'Tiêu chuẩn xây dựng', value: PROJECT_DETAILS.houseSpec },
    { label: 'Mức giá dự kiến', value: PROJECT_DETAILS.expectedPrice, highlight: true },
    { label: 'Pháp lý dự án', value: PROJECT_DETAILS.legalStatus },
    { label: 'Hạ tầng kỹ thuật', value: PROJECT_DETAILS.infrastructure },
  ];

  const pillarIcons = [MapPin, Compass, TrendingUp, Home];

  return (
    <section id="tong-quan" className="py-20 bg-[#F4ECDD] text-[#3F2E1F] relative overflow-hidden border-b border-[#CDB083]/60">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Quy Hoạch Đô Thị Xanh & Bền Vững
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] tracking-tight font-serif text-balance leading-tight">
            Khu Đô Thị ARA – Kiến Tạo Giá Trị Sống
          </h2>
          <p className="mt-4 text-[#66513D] text-sm sm:text-base leading-relaxed text-balance">
            Quy hoạch bài bản theo mô hình sinh thái đô thị kiểu mới, mang lại không gian sống trong lành,
            hạ tầng hoàn thiện và cơ hội gia tăng giá trị tài sản vượt trội cho chủ nhân.
          </p>
        </div>

        {/* Narrative & High-impact Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-5 flex flex-col gap-4 text-[#66513D] leading-relaxed text-sm sm:text-base">
            <p>
              <strong className="text-[#3F2E1F]">Khu đô thị ARA</strong> là khu đô thị nhà phố được quy hoạch đồng bộ theo định hướng{' '}
              <span className="text-[#78572F] font-semibold">đô thị sinh thái, hiện đại và bền vững</span>,
              mang đến không gian sống chất lượng với hạ tầng hoàn thiện, cảnh quan xanh và hệ thống tiện ích đa dạng.
            </p>
            <p>
              Dự án sở hữu vị trí kết nối thuận tiện đến các khu công nghiệp trọng điểm, trung tâm hành chính, trường học, bệnh viện
              và các dịch vụ thiết yếu, đáp ứng trọn vẹn mọi nhu cầu sinh hoạt hàng ngày của cư dân.
            </p>
            <p>
              Các sản phẩm tại <strong className="text-[#3F2E1F]">Khu đô thị ARA</strong> được thiết kế hiện đại, tối ưu công năng trên nhiều diện tích khác nhau,
              phù hợp cho cả nhu cầu an cư lâu dài và kinh doanh dịch vụ. Bên cạnh đó, dự án có{' '}
              <strong className="text-[#78572F]">pháp lý hoàn thiện minh bạch</strong>, quy hoạch khang trang cùng hệ thống tiện ích nội khu hoàn chỉnh, góp phần xây dựng
              cộng đồng cư dân văn minh và thịnh vượng.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden shadow-xl border border-[#CDB083] group relative transition-all duration-500">
              <SafeImage
                src={MAP_IMAGES.overviewBanner}
                alt="Phối cảnh Khu đô thị ARA"
                fallbackTitle="Phối cảnh Khu Đô Thị ARA"
                aspectRatioClass="aspect-16/9"
                allowZoom={true}
                onZoom={() =>
                  onOpenImageModal(
                    MAP_IMAGES.overviewBanner,
                    'Khu Đô Thị ARA'
                  )
                }
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* Project Specifications Table */}
        <div className="bg-[#FAF6EE] rounded-xl shadow-sm border border-[#CDB083]/80 p-6 sm:p-8 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CDB083]/60 pb-5 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E6D5B8] text-[#3F2E1F] flex items-center justify-center border border-[#CDB083]/70">
                <Building2 className="w-5 h-5 text-[#9A7340]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#3F2E1F]">
                  Thông Số Kỹ Thuật Dự Án
                </h3>
                <p className="text-xs text-[#705B45]">Cập nhật theo hồ sơ phê duyệt quy hoạch chính thức</p>
              </div>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A7340]">
              Hạ tầng hoàn thiện
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {specs.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col sm:flex-row sm:items-center justify-between py-3 px-4 rounded-lg border transition-all duration-200 hover:bg-[#E6D5B8]/60 hover:border-[#9A7340] ${
                  index % 2 === 0
                    ? 'bg-[#F4ECDD]/70 border-[#CDB083]/50'
                    : 'bg-[#FAF6EE] border-[#CDB083]/40'
                }`}
              >
                <span className="text-xs sm:text-sm font-medium text-[#705B45]">{item.label}</span>
                <span
                  className={`text-xs sm:text-sm font-semibold mt-1 sm:mt-0 text-left sm:text-right ${
                    item.highlight ? 'text-[#78572F] font-bold' : 'text-[#3F2E1F]'
                  }`}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Lý do vàng trên nền Travertine chuẩn theara.vn */}
        <div className="relative rounded-xl overflow-hidden p-6 sm:p-10 bg-[#E6D5B8] border border-[#CDB083] shadow-sm">
          <div className="relative z-10">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-2">
                Giá Trị Đầu Tư Bền Vững
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#3F2E1F] font-serif text-balance">
                4 Lý Do Vàng Nên Sở Hữu & Đầu Tư Khu Đô Thị ARA
              </h3>
              <p className="text-xs sm:text-sm text-[#66513D] mt-2">
                Sự hội tụ trọn vẹn giữa giá trị an cư đích thực và khả năng sinh lời bền vững
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_PILLARS.map((pillar, idx) => {
                const IconComp = pillarIcons[idx] || Sparkles;

                return (
                  <div
                    key={pillar.index}
                    className="bg-[#FAF6EE] rounded-xl p-6 border border-[#CDB083]/80 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-[#9A7340] transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-3xl font-semibold text-[#9A7340] font-serif tabular-nums group-hover:text-[#3F2E1F] transition-colors">
                          {pillar.index}
                        </span>
                        <div className="w-10 h-10 rounded-lg bg-[#F4ECDD] border border-[#CDB083]/70 text-[#9A7340] group-hover:bg-[#3F2E1F] group-hover:text-[#D6B56A] flex items-center justify-center transition-colors">
                          <IconComp className="w-5 h-5" />
                        </div>
                      </div>

                      <h4 className="text-lg font-serif font-semibold text-[#3F2E1F] group-hover:text-[#78572F] transition-colors mb-2 leading-snug">
                        {pillar.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-[#66513D] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[#CDB083]/50 flex items-center gap-1.5 text-xs font-semibold text-[#78572F]">
                      <CheckCircle2 className="w-4 h-4 text-[#9A7340] shrink-0" />
                      <span>{pillar.highlight}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
