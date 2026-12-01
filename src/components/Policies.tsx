import React from 'react';
import { motion } from 'motion/react';
import {
  Landmark,
  Percent,
  Hourglass,
  Handshake,
  ArrowRight,
  Gift,
  Trophy,
  Sparkles,
  BadgePercent,
} from 'lucide-react';
import { PROJECT_DETAILS, MAP_IMAGES } from '../data/projectData';
import { GeometricPatternOverlay } from './ArchitecturalPatterns';

interface PoliciesProps {
  onOpenConsultModal: () => void;
  onOpenImageModal?: (url: string, title: string, caption?: string) => void;
  embeddedOnSubpage?: boolean;
}

const RENTAL_LOAN_HIGHLIGHTS = [
  {
    icon: Landmark,
    title: 'Vay đến 70%',
    desc: 'Ngân hàng đối tác Vietbank',
  },
  {
    icon: Percent,
    title: 'Lãi 7,2%/năm',
    desc: 'Cố định 24 tháng đầu',
  },
  {
    icon: Hourglass,
    title: 'Ân hạn gốc 36 tháng',
    desc: '3 năm đầu chưa phải trả nợ gốc',
  },
  {
    icon: Handshake,
    title: 'Thuê lại 12 triệu/tháng',
    desc: '24 tháng · từ khi nhận nhà & hoàn thiện nội thất',
  },
];

const PAYMENT_OPTIONS = [
  {
    id: 'fast-70',
    title: 'Thanh toán nhanh 70%',
    desc: 'Đạt 70% trong 10 ngày kể từ ngày mở bán',
    paymentDiscount: 'Chiết khấu thanh toán: 6%',
    totalDiscount: '7,5%',
    featured: true,
    badge: 'CAO NHẤT',
  },
  {
    id: 'bank-loan',
    title: 'Vay ngân hàng',
    desc: 'Tự có 20% · Vietbank cho vay 70%',
    paymentDiscount: 'Chiết khấu thanh toán: 3%',
    totalDiscount: '4,5%',
    featured: false,
  },
  {
    id: 'fast-50',
    title: 'Thanh toán nhanh 50%',
    desc: 'Đạt 50% trong 10 ngày kể từ ngày mở bán',
    paymentDiscount: 'Chiết khấu thanh toán: 2%',
    totalDiscount: '3,5%',
    featured: false,
  },
  {
    id: 'standard',
    title: 'Thanh toán chuẩn',
    desc: '20 đợt theo tiến độ xây dựng',
    paymentDiscount: 'Chiết khấu thanh toán: 0%',
    totalDiscount: '1,5%',
    featured: false,
  },
];

const LUCKY_DRAW_PRIZES = [
  { rank: 'Giải đặc biệt', qty: '1', value: 'Ô tô VinFast VF7', highlight: true },
  { rank: 'Giải nhất', qty: '1', value: 'Ô tô VinFast VF3', highlight: true },
  { rank: 'Giải nhì', qty: '1', value: '100 triệu', highlight: false },
  { rank: 'Giải ba', qty: '2', value: '50 triệu', highlight: false },
  { rank: 'Khuyến khích cao', qty: '6', value: '25 triệu', highlight: false },
  { rank: 'May mắn', qty: '10', value: '15 triệu', highlight: false },
  { rank: 'Đồng hành', qty: '79', value: '10 triệu', highlight: false },
];

export const Policies: React.FC<PoliciesProps> = ({
  onOpenImageModal,
  embeddedOnSubpage = false,
}) => {
  return (
    <section
      id="chinh-sach"
      className={`${
        embeddedOnSubpage ? 'py-12' : 'py-20'
      } bg-[#E6D5B8] text-[#3F2E1F] relative overflow-hidden border-b border-[#CDB083]`}
    >
      {/* Họa tiết sao Hồi giáo chìm trang trí (alt rỗng chuẩn accessibility & SEO) */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={MAP_IMAGES.policyPattern}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover opacity-35 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-[#E6D5B8]/45"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {!embeddedOnSubpage && (
          <div className="max-w-4xl mx-auto text-center">
            <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
              Bảng Giá &amp; Chính Sách Ưu Đãi 2026
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] tracking-tight font-serif text-balance leading-tight">
              Bảng Giá Và Chính Sách Thanh Toán Khu Đô Thị ARA Bình Minh
            </h2>
            <p className="mt-5 text-[#4A3726] text-sm sm:text-base leading-relaxed bg-[#FAF6EE]/95 border border-[#CDB083] rounded-xl p-5 text-left shadow-xs">
              <strong className="text-[#3F2E1F]">Giá bán Khu Đô Thị ARA</strong> dự kiến chỉ từ{' '}
              <strong className="text-[#78572F]">2,5 tỷ đồng/căn</strong> nhà phố 1 trệt 2 lầu hoàn thiện. Khách hàng được Vietbank hỗ trợ vay đến 70%, lãi suất cố định 7,2%/năm (24 tháng đầu), ân hạn gốc 36 tháng, chính sách thuê lại 12 triệu/tháng (50 căn đầu), chiết khấu thanh toán đến{' '}
              <strong className="text-[#78572F]">7,5%</strong> và tham gia chương trình bốc thăm trúng xe VinFast VF7, VF3.
            </p>
          </div>
        )}
        {/* ================================================================
            PHẦN 1: TIỀN THUÊ LO TRỌN TIỀN LÃI
        ================================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2C1F14] via-[#453120] to-[#2C1F14] border border-[#D6B56A]/65 shadow-2xl p-6 sm:p-8 lg:p-10 text-[#F4ECDD]"
        >
          <GeometricPatternOverlay variant="arch" tone="dark" opacityClass="opacity-[0.08]" />
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#D6B56A]/10 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-7 border-b border-[#CDB083]/25">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6B56A] mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#D6B56A]" />
                  <span>Điểm Nhấn Tài Chính Đột Phá</span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold text-[#FAF6EE] tracking-tight leading-tight">
                  TIỀN THUÊ LO TRỌN TIỀN LÃI
                </h3>
                <p className="text-xs sm:text-sm text-[#E6D5B8] italic mt-1.5">
                  Điểm nhấn số 1 – chỉ dành cho 50 căn đầu tiên
                </p>
              </div>

              <a
                href={PROJECT_DETAILS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D6B56A] via-[#E5C77B] to-[#C9A04F] hover:brightness-110 text-[#2C1F14] font-bold text-xs uppercase tracking-wider shadow-lg transition-all shrink-0 cursor-pointer"
              >
                <span>Giữ Suất 50 Căn Đầu Tiên</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 2-Column Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: 4 Feature Rows with staggered animations */}
              <div className="lg:col-span-6 space-y-4">
                {RENTAL_LOAN_HIGHLIGHTS.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: idx * 0.1 }}
                      whileHover={{ x: 6 }}
                      className="flex items-center gap-4 p-3.5 rounded-xl bg-[#24180F]/55 border border-[#CDB083]/25 hover:border-[#D6B56A]/60 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-full border border-[#D6B56A]/65 bg-[#3A2718] text-[#E6BE6C] flex items-center justify-center shrink-0 shadow-inner group-hover:bg-[#D6B56A] group-hover:text-[#2C1F14] transition-colors">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base sm:text-lg font-bold text-[#FAF6EE] leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#E6D5B8]/85 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Right: Animated Cashflow Comparison Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="lg:col-span-6 rounded-2xl bg-[#24180F]/90 border border-[#D6B56A]/60 p-6 sm:p-8 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-[#D6B56A]/10 blur-2xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="text-xs sm:text-sm font-medium text-[#E6D5B8]">
                      Mỗi tháng (triệu đồng)
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#D6B56A]/15 border border-[#D6B56A]/40 text-[11px] font-semibold text-[#F0D48C]">
                      Dòng tiền dương
                    </span>
                  </div>

                  {/* Animated Comparison Bars */}
                  <div className="space-y-5">
                    {/* Bar 1: Tiền thuê lại = 12 */}
                    <div className="grid grid-cols-12 items-center gap-3">
                      <span className="col-span-4 text-xs sm:text-sm font-semibold text-[#FAF6EE]">
                        Tiền thuê lại
                      </span>
                      <div className="col-span-6 h-10 rounded-lg bg-[#3A2718]/60 overflow-hidden p-0.5">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          style={{ originX: 0 }}
                          className="h-full w-full rounded-md bg-gradient-to-r from-[#C99B44] via-[#E2BA66] to-[#F0D48C] shadow-md"
                        />
                      </div>
                      <span className="col-span-2 text-right font-serif text-2xl sm:text-3xl font-bold text-[#F0D48C] tabular-nums">
                        12
                      </span>
                    </div>

                    {/* Bar 2: Lãi vay = 10,5 */}
                    <div className="grid grid-cols-12 items-center gap-3">
                      <span className="col-span-4 text-xs sm:text-sm font-semibold text-[#E6D5B8]">
                        Lãi vay
                      </span>
                      <div className="col-span-6 h-10 rounded-lg bg-[#3A2718]/60 overflow-hidden p-0.5">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          style={{ originX: 0 }}
                          className="h-full w-[87.5%] rounded-md bg-gradient-to-r from-[#D6C6B2] to-[#EFE5D6] shadow-sm"
                        />
                      </div>
                      <span className="col-span-2 text-right font-serif text-2xl sm:text-3xl font-bold text-[#FAF6EE] tabular-nums">
                        10,5
                      </span>
                    </div>
                  </div>

                  {/* Hero Surplus Metric */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mt-8 pt-6 border-t border-[#CDB083]/25 flex flex-wrap items-baseline gap-2.5"
                  >
                    <span className="font-serif text-5xl sm:text-6xl font-bold text-[#F0D48C] tracking-tight tabular-nums leading-none">
                      +1,5
                    </span>
                    <span className="text-base sm:text-xl font-bold text-[#FAF6EE]">
                      triệu/tháng dư ra
                    </span>
                  </motion.div>

                  <p className="mt-4 text-xs text-[#E6D5B8]/80 italic">
                    Minh họa: căn 2,5 tỷ, vay 70% = 1,75 tỷ × 7,2%/năm
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ================================================================
            PHẦN 2: CHỌN THANH TOÁN – NHẬN ƯU ĐÃI
        ================================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2C1F14] via-[#453120] to-[#2C1F14] border border-[#D6B56A]/65 shadow-2xl p-6 sm:p-8 lg:p-10 text-[#F4ECDD]"
        >
          <GeometricPatternOverlay variant="lattice" tone="dark" opacityClass="opacity-[0.08]" />

          <div className="relative z-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-9 border-b border-[#CDB083]/25">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6B56A] mb-2">
                  <BadgePercent className="w-3.5 h-3.5 text-[#D6B56A]" />
                  <span>Phương Án Thanh Toán Linh Hoạt</span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold text-[#FAF6EE] tracking-tight leading-tight">
                  CHỌN THANH TOÁN – NHẬN ƯU ĐÃI
                </h3>
                <p className="text-xs sm:text-sm text-[#E6D5B8] italic mt-1.5">
                  Tổng chiết khấu = chiết khấu thanh toán + 1,5% ưu đãi mở bán
                </p>
              </div>

              <a
                href={PROJECT_DETAILS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#D6B56A]/70 bg-[#24180F]/60 hover:bg-[#D6B56A] hover:text-[#2C1F14] text-[#F0D48C] font-semibold text-xs uppercase tracking-wider transition-all shrink-0 cursor-pointer"
              >
                <span>Nhận Bảng Tính Chiết Khấu</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 4 Payment Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
              {PAYMENT_OPTIONS.map((option, idx) => (
                <motion.a
                  key={option.id}
                  href={PROJECT_DETAILS.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.09 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className={`relative rounded-xl p-6 flex flex-col justify-between transition-shadow cursor-pointer group ${
                    option.featured
                      ? 'bg-gradient-to-b from-[#E5BF6E] via-[#D8AC53] to-[#C8973E] text-[#2C1F14] border-2 border-[#F8E4A8] shadow-xl shadow-black/30'
                      : 'bg-[#2B1D12]/90 text-[#F4ECDD] border border-[#D6B56A]/45 hover:border-[#F0D48C] shadow-lg hover:shadow-2xl'
                  }`}
                >
                  {/* Floating Best Badge */}
                  {option.badge && (
                    <span className="absolute -top-3.5 left-5 px-4 py-1 rounded-full bg-[#24180F] text-[#F0D48C] border border-[#F0D48C]/60 text-[10px] font-bold uppercase tracking-[0.18em] shadow-md">
                      {option.badge}
                    </span>
                  )}

                  <div className="mb-8">
                    <h4
                      className={`text-lg sm:text-xl font-bold leading-snug mb-3 ${
                        option.featured ? 'text-[#24180F]' : 'text-[#FAF6EE] group-hover:text-[#F0D48C] transition-colors'
                      }`}
                    >
                      {option.title}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        option.featured ? 'text-[#3F2E1F] font-medium' : 'text-[#E6D5B8]/85'
                      }`}
                    >
                      {option.desc}
                    </p>
                  </div>

                  <div>
                    <div
                      className={`text-xs font-bold mb-2 pb-2 border-b ${
                        option.featured
                          ? 'text-[#2C1F14] border-[#3F2E1F]/20'
                          : 'text-[#FAF6EE] border-[#CDB083]/20'
                      }`}
                    >
                      {option.paymentDiscount}
                    </div>
                    <div
                      className={`font-serif text-4xl sm:text-5xl font-bold tracking-tight tabular-nums leading-none mt-3 ${
                        option.featured ? 'text-[#24180F]' : 'text-[#F0D48C]'
                      }`}
                    >
                      {option.totalDiscount}
                    </div>
                    <span
                      className={`block text-xs mt-1.5 font-medium ${
                        option.featured ? 'text-[#3F2E1F]' : 'text-[#E6D5B8]/80'
                      }`}
                    >
                      tổng chiết khấu
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ================================================================
            PHẦN 3: MUA ĐƯỢC NHÀ – ĐÓN LỘC ARA (Kèm hình ảnh VinFast VF7)
        ================================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2C1F14] via-[#453120] to-[#2C1F14] border border-[#D6B56A]/65 shadow-2xl p-6 sm:p-8 lg:p-10 text-[#F4ECDD]"
        >
          <GeometricPatternOverlay variant="arch" tone="dark" opacityClass="opacity-[0.09]" />

          <div className="relative z-10">
            {/* Compact Header Row */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-7 border-b border-[#CDB083]/25">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6B56A] mb-2">
                  <Trophy className="w-3.5 h-3.5 text-[#D6B56A]" />
                  <span>Chương Trình Tri Ân Đặc Biệt</span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold text-[#FAF6EE] tracking-tight leading-tight">
                  MUA ĐƯỢC NHÀ – ĐÓN LỘC ARA
                </h3>
                <p className="text-xs sm:text-sm text-[#E6D5B8] italic mt-1.5">
                  Chương trình tri ân bốc thăm cho 200 căn ký HĐMB đầu tiên
                </p>
              </div>

              <a
                href={PROJECT_DETAILS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D6B56A] via-[#E5C77B] to-[#C9A04F] hover:brightness-110 text-[#2C1F14] font-bold text-xs uppercase tracking-wider shadow-lg transition-all shrink-0 cursor-pointer"
              >
                <span>Đăng Ký Giữ Mã Dự Thưởng</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 2-Column Compact Visual & Prize Structure Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Column: New Cool VinFast VF7 Showcase + Golden Odds Highlight Card */}
              <div className="lg:col-span-6 flex flex-col gap-5">
                {/* VinFast VF7 Grand Prize Image */}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  onClick={() =>
                    onOpenImageModal?.(
                      MAP_IMAGES.vf7Prize,
                      'Giải Đặc Biệt: Ô tô VinFast VF7',
                      'Chương trình Mua Được Nhà – Đón Lộc ARA dành cho 200 căn ký HĐMB đầu tiên'
                    )
                  }
                  className="relative rounded-xl overflow-hidden border border-[#D6B56A]/60 shadow-2xl bg-[#1A110B] aspect-16/9 group cursor-pointer"
                >
                  <img
                    src={MAP_IMAGES.vf7Prize}
                    alt="Minh họa giải thưởng ô tô VinFast VF7 trong chương trình Mua Được Nhà Đón Lộc Khu Đô Thị ARA"
                    width={1400}
                    height={788}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#24180F]/95 via-[#24180F]/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0D48C]">
                        Giải Đặc Biệt · 01 Xe
                      </span>
                      <div className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF6EE] leading-tight">
                        Ô tô VinFast VF7
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-[#2C1F14]/85 border border-[#D6B56A]/60 text-[11px] font-semibold text-[#F0D48C] backdrop-blur-sm">
                      Giải Nhất: VinFast VF3
                    </span>
                  </div>
                </motion.div>

                {/* Golden Highlight Card */}
                <div className="rounded-xl bg-gradient-to-br from-[#E2BC6B] via-[#D6AA51] to-[#C6953D] text-[#2C1F14] p-5 sm:p-6 shadow-lg border border-[#F5DF9E]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 flex-1">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#3F2E1F] mb-1">
                      <Gift className="w-4 h-4 text-[#2C1F14]" />
                      <span>Cứ 2 căn</span>
                    </div>
                    <div className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1F14] leading-none">
                      có 1 giải
                    </div>
                    <p className="text-xs font-semibold text-[#3F2E1F] mt-2.5">
                      100 giải · 200 mã dự thưởng · mỗi căn 1 mã
                    </p>
                  </div>

                  <div className="sm:border-l border-[#3F2E1F]/25 sm:pl-5 pt-3 sm:pt-0 border-t sm:border-t-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#3F2E1F]/85 mb-0.5">
                      Tổng giá trị giải
                    </span>
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1F14] tabular-nums whitespace-nowrap">
                      2,394 tỷ đồng
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Clean 7-Tier Prize Structure Table */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div className="overflow-hidden rounded-xl border border-[#D6B56A]/45 shadow-lg bg-[#2C1F14]/70 flex-1 flex flex-col">
                  <table className="w-full text-left border-collapse flex-1">
                    <thead>
                      <tr className="bg-[#F0D48C] text-[#2C1F14] text-xs font-bold uppercase tracking-wider">
                        <th className="py-3.5 px-4 sm:px-5">Hạng giải</th>
                        <th className="py-3.5 px-3 text-center">SL</th>
                        <th className="py-3.5 px-4 sm:px-5 text-right">Giá trị mỗi giải</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs sm:text-sm divide-y divide-[#CDB083]/15">
                      {LUCKY_DRAW_PRIZES.map((item, index) => (
                        <tr
                          key={item.rank}
                          className={
                            index % 2 === 0
                              ? 'bg-[#4E3622]/70 hover:bg-[#5B4028]/85 transition-colors'
                              : 'bg-[#342316]/80 hover:bg-[#46301F]/85 transition-colors'
                          }
                        >
                          <td
                            className={`py-3 px-4 sm:px-5 ${
                              item.highlight
                                ? 'font-bold text-[#F0D48C]'
                                : 'font-medium text-[#F4ECDD]'
                            }`}
                          >
                            {item.rank}
                          </td>
                          <td
                            className={`py-3 px-3 text-center tabular-nums ${
                              item.highlight
                                ? 'font-bold text-[#F0D48C]'
                                : 'font-semibold text-[#E6D5B8]'
                            }`}
                          >
                            {item.qty}
                          </td>
                          <td
                            className={`py-3 px-4 sm:px-5 text-right tabular-nums ${
                              item.highlight
                                ? 'font-bold text-[#F0D48C]'
                                : 'font-semibold text-[#FAF6EE]'
                            }`}
                          >
                            {item.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-[#24180F] border-t border-[#D6B56A]/45 text-xs sm:text-sm font-bold text-[#F0D48C]">
                        <td className="py-3.5 px-4 sm:px-5 uppercase tracking-wider text-[11px]">
                          Tổng cộng cơ cấu giải
                        </td>
                        <td className="py-3.5 px-3 text-center tabular-nums">100</td>
                        <td className="py-3.5 px-4 sm:px-5 text-right tabular-nums">2,394 tỷ đồng</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
