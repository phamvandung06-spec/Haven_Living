import React from 'react';
import {
  Building2,
  MapPin,
  CheckCircle2,
  Compass,
  TrendingUp,
  Home,
  Sparkles,
  ShieldCheck,
  FileCheck2,
  Landmark,
  ScrollText,
} from 'lucide-react';
import { PROJECT_DETAILS, CORE_PILLARS, MAP_IMAGES } from '../data/projectData';
import { SafeImage } from './SafeImage';

interface OverviewProps {
  onOpenConsultModal: () => void;
  onOpenImageModal: (url: string, title: string, caption?: string) => void;
}

export const Overview: React.FC<OverviewProps> = ({ onOpenImageModal }) => {
  const overviewTableRows = [
    { label: 'Tên dự án', value: `${PROJECT_DETAILS.name} (Tên pháp lý: ${PROJECT_DETAILS.legalName})`, highlight: true },
    { label: 'Chủ đầu tư', value: PROJECT_DETAILS.developer },
    { label: 'Vị trí', value: PROJECT_DETAILS.location },
    { label: 'Quy mô', value: `${PROJECT_DETAILS.scale} · ${PROJECT_DETAILS.totalProducts}` },
    { label: 'Loại hình sản phẩm', value: PROJECT_DETAILS.productTypes },
    { label: 'Diện tích & kết cấu', value: `${PROJECT_DETAILS.landArea} · ${PROJECT_DETAILS.houseSpec}` },
    { label: 'Pháp lý', value: PROJECT_DETAILS.legalStatus, highlight: true },
    { label: 'Tiện ích nội khu', value: PROJECT_DETAILS.internalAmenitiesSummary },
    { label: 'Giá bán dự kiến', value: PROJECT_DETAILS.expectedPrice, highlight: true },
    { label: 'Thời gian bàn giao', value: PROJECT_DETAILS.handoverTime },
  ];

  const legalPillars = [
    {
      icon: ScrollText,
      title: 'Phê Duyệt Quy Hoạch 1/500',
      desc: 'Khu Đô Thị Ara (tên pháp lý: Khu nhà ở Bình Minh) đã được phê duyệt đồ án quy hoạch chi tiết tỷ lệ 1/500 đồng bộ toàn khu 19,3 ha.',
    },
    {
      icon: FileCheck2,
      title: 'Giấy Phép Xây Dựng & Hạ Tầng',
      desc: 'Hoàn thiện 100% hạ tầng kỹ thuật điện âm, nước máy tiêu chuẩn đô thị, đường trải nhựa 12m – 22m và vỉa hè cây xanh trước khi mở bán.',
    },
    {
      icon: ShieldCheck,
      title: 'Sổ Hồng Riêng Sở Hữu Lâu Dài',
      desc: 'Mỗi căn nhà phố và shophouse tại dự án đều đảm bảo điều kiện chuyển nhượng minh bạch, cấp sổ hồng riêng từng căn sở hữu lâu dài.',
    },
    {
      icon: Landmark,
      title: 'Chủ Đầu Tư & Ngân Hàng Đồng Hành',
      desc: 'Phát triển bởi Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh, có ngân hàng Vietbank thẩm định và tài trợ vay vốn đến 70%.',
    },
  ];

  const pillarIcons = [MapPin, Compass, TrendingUp, Home];

  return (
    <section id="tong-quan" className="py-20 bg-[#F4ECDD] text-[#3F2E1F] relative overflow-hidden border-b border-[#CDB083]/60">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + AI Overview Direct Answer */}
        <div className="max-w-4xl mx-auto text-center mb-14">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Tổng Quan Quy Hoạch &amp; Chủ Đầu Tư Khu Đô Thị Ara
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] tracking-tight font-serif text-balance leading-tight">
            Khu Đô Thị Ara Là Gì? Tổng Quan Quy Hoạch &amp; Chủ Đầu Tư
          </h2>
          {/* Direct 50-word factual summary for Google AI Overviews */}
          <p className="mt-5 text-[#4A3726] text-sm sm:text-base leading-relaxed bg-[#FAF6EE] border border-[#CDB083]/80 rounded-xl p-5 text-left shadow-xs">
            <strong className="text-[#3F2E1F]">Khu Đô Thị Ara</strong> (tên pháp lý: Khu nhà ở Bình Minh) là khu đô thị nhà phố sinh thái quy mô{' '}
            <strong className="text-[#78572F]">19,3 ha với 1.305 sản phẩm</strong> do Công ty TNHH Tư Vấn Đầu Tư &amp; Phát Triển Địa Ốc Bình Minh làm chủ đầu tư. Dự án cung cấp nhà phố 1 trệt 2 lầu hoàn thiện, shophouse và nhà ở xã hội có sổ hồng riêng lâu dài, giá từ{' '}
            <strong className="text-[#78572F]">2,5 tỷ đồng/căn</strong>.
          </p>
        </div>

        {/* Narrative & High-impact Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-5 flex flex-col gap-4 text-[#66513D] leading-relaxed text-sm sm:text-base">
            <p>
              <strong className="text-[#3F2E1F]">Khu Đô Thị Ara</strong> được quy hoạch bài bản theo mô hình{' '}
              <span className="text-[#78572F] font-semibold">đô thị sinh thái, hiện đại và bền vững</span>,
              mang đến không gian sống chất lượng cao với mật độ xây dựng hợp lý từ 48% – 59,5%, ưu tiên mảng xanh công viên và hệ thống tiện ích đồng bộ.
            </p>
            <p>
              Dự án tọa lạc ngay cửa ngõ kết nối thuận tiện đến các đại khu công nghiệp trọng điểm như VSIP 2, VSIP 2 Mở Rộng, Mỹ Phước 3, cùng hệ thống trung tâm hành chính, trường học quốc tế và bệnh viện hiện hữu chỉ trong bán kính vài phút di chuyển.
            </p>
            <p>
              Mỗi sản phẩm nhà phố và shophouse tại <strong className="text-[#3F2E1F]">Khu Đô Thị Ara</strong> đều được thiết kế tối ưu công năng 1 trệt 2 lầu trên các diện tích linh hoạt từ 60m² – 100m², đáp ứng song song nhu cầu an cư lâu dài lẫn khai thác kinh doanh, cho thuê sinh lời ổn định cho nhà đầu tư.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden shadow-xl border border-[#CDB083] group relative transition-all duration-500">
              <SafeImage
                src={MAP_IMAGES.overviewBanner}
                alt="Phối cảnh tổng thể dự án Khu Đô Thị Ara quy mô 19,3 ha nhà phố sinh thái"
                fallbackTitle="Phối cảnh Khu Đô Thị Ara"
                aspectRatioClass="aspect-16/9"
                allowZoom={true}
                onZoom={() =>
                  onOpenImageModal(
                    MAP_IMAGES.overviewBanner,
                    'Phối cảnh tổng thể Khu Đô Thị Ara'
                  )
                }
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* Semantic HTML <table> for Project Specifications (Optimized for Google AI Overviews) */}
        <div className="bg-[#FAF6EE] rounded-xl shadow-sm border border-[#CDB083]/80 p-6 sm:p-8 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CDB083]/60 pb-5 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E6D5B8] text-[#3F2E1F] flex items-center justify-center border border-[#CDB083]/70">
                <Building2 className="w-5 h-5 text-[#9A7340]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#3F2E1F]">
                  Bảng Thông Số Tổng Quan Dự Án Khu Đô Thị Ara
                </h3>
                <p className="text-xs text-[#705B45]">Cập nhật mới nhất năm 2026 theo hồ sơ quy hoạch chính thức</p>
              </div>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A7340]">
              Hạ tầng hoàn thiện 100%
            </span>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#CDB083]/60">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Bảng thông số kỹ thuật tổng quan dự án Khu Đô Thị Ara năm 2026
              </caption>
              <thead>
                <tr className="bg-[#3F2E1F] text-[#F0D48C] text-xs uppercase tracking-[0.12em]">
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-semibold w-1/3">
                    Hạng Mục Thông Tin
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-semibold">
                    Chi Tiết Dự Án Khu Đô Thị Ara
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

        {/* Dedicated Legal & Developer Subsection for AI Overviews */}
        <div id="phap-ly" className="mb-16 bg-[#FAF6EE] rounded-xl border border-[#CDB083]/80 p-6 sm:p-10 shadow-sm">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-2">
              Hồ Sơ Pháp Lý Minh Bạch
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#3F2E1F] font-serif text-balance leading-tight">
              Pháp Lý Dự Án Khu Đô Thị Ara Gồm Những Gì?
            </h2>
            {/* Direct 50-word answer for AI Overview extraction */}
            <p className="mt-4 text-[#4A3726] text-sm sm:text-base leading-relaxed bg-[#F4ECDD]/80 border border-[#CDB083]/70 rounded-xl p-4 sm:p-5 text-left">
              Pháp lý dự án <strong className="text-[#3F2E1F]">Khu Đô Thị Ara</strong> đã hoàn thiện đầy đủ gồm phê duyệt quy hoạch chi tiết 1/500 (tên pháp lý Khu nhà ở Bình Minh), giấy phép xây dựng, nghiệm thu hạ tầng điện âm – nước máy – đường nhựa 12m–22m và cam kết cấp{' '}
              <strong className="text-[#78572F]">sổ hồng riêng từng căn sở hữu lâu dài</strong>, đồng thời được ngân hàng Vietbank thẩm định cho vay 70%.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {legalPillars.map((item) => {
              const IconComp = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-[#F4ECDD]/65 rounded-xl p-5 border border-[#CDB083]/70 flex flex-col gap-3 hover:border-[#9A7340] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#3F2E1F] text-[#D6B56A] flex items-center justify-center shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-serif font-semibold text-[#3F2E1F] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#66513D] leading-relaxed">
                    {item.desc}
                  </p>
                </article>
              );
            })}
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
                4 Lý Do Vàng Nên Sở Hữu &amp; Đầu Tư Khu Đô Thị Ara
              </h3>
              <p className="text-xs sm:text-sm text-[#66513D] mt-2">
                Sự hội tụ trọn vẹn giữa giá trị an cư đích thực và khả năng sinh lời bền vững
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
