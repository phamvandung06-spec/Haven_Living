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
  onNavigate?: (path: string, hash?: string) => void;
}

export const Overview: React.FC<OverviewProps> = ({ onOpenImageModal }) => {
  const overviewTableRows = [
    {
      label: 'Tên dự án',
      value: `${PROJECT_DETAILS.name} (Tên pháp lý: ${PROJECT_DETAILS.legalName})`,
      highlight: true,
    },
    { label: 'Chủ đầu tư', value: PROJECT_DETAILS.developer },
    { label: 'Vị trí', value: PROJECT_DETAILS.location },
    { label: 'Quy mô', value: `${PROJECT_DETAILS.scale} · ${PROJECT_DETAILS.totalProducts}` },
    { label: 'Loại hình sản phẩm', value: PROJECT_DETAILS.productTypes },
    {
      label: 'Diện tích & kết cấu',
      value: `${PROJECT_DETAILS.landArea} · ${PROJECT_DETAILS.houseSpec}`,
    },
    { label: 'Pháp lý', value: PROJECT_DETAILS.legalStatus, highlight: true },
    { label: 'Tiện ích nội khu', value: PROJECT_DETAILS.internalAmenitiesSummary },
    { label: 'Giá bán dự kiến', value: PROJECT_DETAILS.expectedPrice, highlight: true },
    { label: 'Thời gian bàn giao', value: PROJECT_DETAILS.handoverTime },
  ];

  const pillarIcons = [MapPin, Compass, TrendingUp, Home];

  return (
    <section
      id="tong-quan"
      className="py-20 bg-[#F4ECDD] text-[#3F2E1F] relative overflow-hidden border-b border-[#CDB083]/60"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Direct Factual Summary */}
        <div className="max-w-4xl mx-auto text-center mb-14">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Tổng Quan Quy Hoạch &amp; Chủ Đầu Tư Khu Đô Thị ARA
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] tracking-tight font-serif text-balance leading-tight">
            Khu Đô Thị ARA Là Gì? Tổng Quan Quy Hoạch &amp; Chủ Đầu Tư
          </h2>
          <p className="mt-5 text-[#4A3726] text-sm sm:text-base leading-relaxed bg-[#FAF6EE] border border-[#CDB083]/80 rounded-xl p-5 text-left shadow-xs">
            <strong className="text-[#3F2E1F]">Khu Đô Thị ARA</strong> (tên pháp lý: Khu nhà ở Bình Minh) là khu đô thị nhà phố sinh thái quy mô{' '}
            <strong className="text-[#78572F]">19,3 ha với 1.305 sản phẩm</strong> tại khu vực Chánh Phú Hòa, TP.HCM do Công ty TNHH Tư Vấn Đầu Tư &amp; Phát Triển Địa Ốc Bình Minh làm chủ đầu tư. Dự án cung cấp nhà phố 1 trệt 2 lầu hoàn thiện, shophouse và 310 căn nhà ở xã hội có sổ hồng riêng lâu dài, giá dự kiến từ{' '}
            <strong className="text-[#78572F]">2,5 tỷ đồng/căn</strong>.
          </p>
        </div>

        {/* Narrative & High-impact Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-5 flex flex-col gap-4 text-[#66513D] leading-relaxed text-sm sm:text-base">
            <p>
              <strong className="text-[#3F2E1F]">Khu Đô Thị ARA</strong> được quy hoạch bài bản theo mô hình{' '}
              <span className="text-[#78572F] font-semibold">đô thị sinh thái, hiện đại và bền vững</span>,
              mang đến không gian sống chất lượng cao với mật độ xây dựng hợp lý từ 48% – 59,5%, ưu tiên mảng xanh công viên và hệ thống tiện ích đồng bộ.
            </p>
            <p>
              Dự án tọa lạc ngay cửa ngõ Chánh Phú Hòa kết nối thuận tiện đến các khu công nghiệp trọng điểm như VSIP 2, VSIP 2 Mở Rộng, Mỹ Phước 3, cùng hệ thống trung tâm hành chính, trường học và bệnh viện hiện hữu chỉ trong bán kính vài phút di chuyển.
            </p>
            <p>
              Mỗi sản phẩm nhà phố và shophouse tại <strong className="text-[#3F2E1F]">Khu Đô Thị ARA</strong> được thiết kế tối ưu công năng 1 trệt 2 lầu trên diện tích lô đất linh hoạt từ 60m² – 100m², đáp ứng song song nhu cầu an cư lâu dài lẫn khai thác kinh doanh, cho thuê ổn định.
            </p>
          </div>

          <div className="lg:col-span-7">
            <figure>
              <div className="rounded-xl overflow-hidden shadow-xl border border-[#CDB083] group relative transition-all duration-500">
                <SafeImage
                  src={MAP_IMAGES.overviewBanner}
                  alt="Phối cảnh tổng thể dự án Khu Đô Thị ARA quy mô 19,3 ha nhà phố sinh thái"
                  fallbackTitle="Phối cảnh Khu Đô Thị ARA"
                  aspectRatioClass="aspect-16/9"
                  width={1200}
                  height={675}
                  allowZoom={true}
                  onZoom={() =>
                    onOpenImageModal(
                      MAP_IMAGES.overviewBanner,
                      'Phối cảnh tổng thể Khu Đô Thị ARA',
                      'Phối cảnh minh họa quy hoạch tổng thể 19,3 ha'
                    )
                  }
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2C1F14]/80 text-[#F4ECDD] text-[11px] font-semibold border border-[#D6B56A]/40">
                  Phối cảnh minh họa
                </span>
              </div>
              <figcaption className="mt-2 text-center text-xs text-[#705B45] italic">
                Phối cảnh minh họa quy hoạch tổng thể Khu Đô Thị ARA quy mô 19,3 ha
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Semantic HTML <table> for Project Specifications */}
        <div className="bg-[#FAF6EE] rounded-xl shadow-sm border border-[#CDB083]/80 p-6 sm:p-8 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CDB083]/60 pb-5 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E6D5B8] text-[#3F2E1F] flex items-center justify-center border border-[#CDB083]/70">
                <Building2 className="w-5 h-5 text-[#9A7340]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#3F2E1F]">
                  Bảng Thông Số Tổng Quan Dự Án Khu Đô Thị ARA
                </h3>
                <p className="text-xs text-[#705B45]">
                  Tổng hợp thông tin quy hoạch công bố và mức giá dự kiến tham khảo năm 2026
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A7340]">
              Hạ tầng điện âm hiện hữu
            </span>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#CDB083]/60">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Bảng thông số kỹ thuật tổng quan dự án Khu Đô Thị ARA
              </caption>
              <thead>
                <tr className="bg-[#3F2E1F] text-[#F0D48C] text-xs uppercase tracking-[0.12em]">
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-semibold w-1/3">
                    Hạng Mục Thông Tin
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-semibold">
                    Chi Tiết Dự Án Khu Đô Thị ARA
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CDB083]/45 text-xs sm:text-sm">
                {overviewTableRows.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={`transition-colors hover:bg-[#E6D5B8]/45 ${
                      idx % 2 === 0 ? 'bg-[#FAF6EE]' : 'bg-[#F4ECDD]/65'
                    }`}
                  >
                    <th
                      scope="row"
                      className="py-3.5 px-4 sm:px-6 font-semibold text-[#5A4430] align-top whitespace-nowrap"
                    >
                      {row.label}
                    </th>
                    <td
                      className={`py-3.5 px-4 sm:px-6 leading-relaxed ${
                        row.highlight ? 'font-bold text-[#78572F]' : 'font-medium text-[#3F2E1F]'
                      }`}
                    >
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4 Lý do vàng trên nền Travertine chuẩn theara.vn */}
        <div className="relative rounded-xl overflow-hidden p-6 sm:p-10 bg-[#E6D5B8] border border-[#CDB083] shadow-sm">
          <div className="relative z-10">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-2">
                Giá Trị An Cư &amp; Đầu Tư
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#3F2E1F] font-serif text-balance">
                4 Lý Do Nên Tìm Hiểu &amp; Sở Hữu Khu Đô Thị ARA
              </h3>
              <p className="text-xs sm:text-sm text-[#66513D] mt-2">
                Sự hội tụ giữa vị trí kết nối khu công nghiệp, pháp lý minh bạch và giải pháp tài chính linh hoạt
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_PILLARS.map((pillar, idx) => {
                const IconComp = pillarIcons[idx] || Sparkles;

                return (
                  <article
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
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
