import React, { useState } from 'react';
import {
  Percent,
  Key,
  TrendingDown,
  Coins,
  FileCheck2,
  Calculator,
  ArrowRight,
  CheckCircle2,
  Gift,
} from 'lucide-react';
import { SALES_POLICIES, PROJECT_DETAILS } from '../data/projectData';
import { GeometricPatternOverlay } from './ArchitecturalPatterns';

interface PoliciesProps {
  onOpenConsultModal: () => void;
  onOpenImageModal?: (url: string, title: string, caption?: string) => void;
}

export const Policies: React.FC<PoliciesProps> = () => {
  // Calculator state: Giá nhà phố 1 trệt 2 lầu hoàn thiện 2,5 Tỷ đồng & lãi suất hỗ trợ 7,2%/năm cố định 2 năm
  const housePrice = 2500000000; // 2.5 tỷ VND
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(30); // 30%
  const [loanYears, setLoanYears] = useState<number>(20); // 20 năm
  const interestRate = 0.072; // 7.2% / năm cố định 2 năm
  const monthlyRentalIncome = 12000000; // 12 triệu VND cam kết thuê / tháng

  // Calculation formulas
  const downPayment = (housePrice * downPaymentPercent) / 100;
  const loanAmount = housePrice - downPayment;
  const numberOfMonths = loanYears * 12;
  const monthlyInterestRate = interestRate / 12;

  // Monthly payment (principal + interest estimated in fixed 2-year period)
  const monthlyPrincipal = loanAmount / numberOfMonths;
  const monthlyInterestFirstMonth = loanAmount * monthlyInterestRate;
  const totalMonthlyPayment = Math.round(monthlyPrincipal + monthlyInterestFirstMonth);

  // Net payment after rental income guarantee
  const netMonthlyPayment = Math.max(0, totalMonthlyPayment - monthlyRentalIncome);

  const formatVND = (num: number) => {
    return new Intl.NumberFormat('vi-VN').format(Math.round(num)) + ' đ';
  };

  const getPolicyIcon = (index: number) => {
    switch (index) {
      case 0:
        return Percent;
      case 1:
        return Key;
      case 2:
        return TrendingDown;
      case 3:
        return Coins;
      default:
        return FileCheck2;
    }
  };

  return (
    <section id="chinh-sach" className="py-20 bg-[#E6D5B8] text-[#3F2E1F] relative overflow-hidden border-b border-[#CDB083]">
      {/* Họa tiết sao Hồi giáo chìm làm mờ nhẹ theo ảnh người dùng tải lên */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/aistudio/H_a_ti_t_sao_H_i_gi_o_tr_n_n_n_kem_e020c81d.png"
          alt=""
          className="w-full h-full object-cover opacity-35 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-[#E6D5B8]/45"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Giải Pháp Tài Chính Vượt Trội
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] tracking-tight font-serif text-balance leading-tight">
            Chính Sách Bán Hàng & Ưu Đãi Khu Đô Thị ARA
          </h2>
          <p className="mt-4 text-[#66513D] text-sm sm:text-base leading-relaxed text-balance">
            Sở hữu sản phẩm tại Khu Đô Thị ARA hôm nay, khách hàng không chỉ an tâm về pháp lý minh bạch hoàn thiện mà còn được
            tận hưởng chính sách bán hàng hấp dẫn giúp tối ưu dòng tiền và bảo đảm lợi nhuận đầu tư.
          </p>
        </div>

        {/* 5 Core Policy Cards + Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SALES_POLICIES.map((policy, idx) => {
            const IconComponent = getPolicyIcon(idx);
            return (
              <div
                key={policy.id}
                className="bg-[#FAF6EE] rounded-xl p-6 border border-[#CDB083]/80 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-[#9A7340] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[#F4ECDD] border border-[#CDB083]/70 text-[#9A7340] flex items-center justify-center group-hover:bg-[#3F2E1F] group-hover:text-[#D6B56A] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9A7340]">
                      {policy.badge}
                    </span>
                  </div>

                  <h4 className="text-xl font-serif font-semibold text-[#3F2E1F] group-hover:text-[#78572F] transition-colors mb-2">
                    {policy.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#66513D] leading-relaxed">
                    {policy.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#CDB083]/50 flex items-center text-xs text-[#705B45]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#9A7340] mr-1.5" />
                  <span>Áp dụng theo chính sách mới nhất</span>
                </div>
              </div>
            );
          })}

          {/* 6th Card: Lucky Draw Promotion for First 200 Units (matching policy card style) */}
          <div className="bg-[#FAF6EE] rounded-xl p-6 border border-[#CDB083]/80 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-[#9A7340] transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#F4ECDD] border border-[#CDB083]/70 text-[#9A7340] flex items-center justify-center group-hover:bg-[#3F2E1F] group-hover:text-[#D6B56A] transition-colors">
                  <Gift className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9A7340]">
                  200 Căn Đầu
                </span>
              </div>

              <h4 className="text-xl font-serif font-semibold text-[#3F2E1F] group-hover:text-[#78572F] transition-colors mb-2">
                Bốc Thăm Trúng Thưởng – Tổng Giải Lên Đến 2,4 Tỷ Đồng
              </h4>

              <p className="text-xs sm:text-sm text-[#66513D] leading-relaxed">
                Chương trình bốc thăm trúng thưởng đặc biệt với tổng giá trị giải thưởng lên đến 2,4 tỷ đồng, áp dụng dành riêng cho 200 căn đầu tiên tại Khu Đô Thị ARA.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-[#CDB083]/50 flex items-center text-xs text-[#705B45]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#9A7340] mr-1.5" />
              <span>Dành cho 200 căn đầu tiên</span>
            </div>
          </div>
        </div>

        {/* Interactive Loan & Cashflow Calculator */}
        <div className="bg-[#FAF6EE] rounded-2xl p-6 sm:p-10 border border-[#CDB083] shadow-lg mb-4">
          <div className="max-w-2xl mb-8">
            <div className="flex items-center gap-2 text-[#9A7340] text-xs font-semibold uppercase tracking-[0.16em] mb-2">
              <Calculator className="w-4 h-4 text-[#9A7340]" />
              <span>Công Cụ Dự Tính Dòng Tiền & Khoản Vay</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#3F2E1F] font-serif">
              Tính Toán Khoản Trả Góp Hàng Tháng
            </h3>
            <p className="text-xs sm:text-sm text-[#66513D] mt-1.5 leading-relaxed">
              Căn cứ mức giá nhà phố 1 trệt 2 lầu hoàn thiện <strong className="text-[#3F2E1F]">2,5 Tỷ đồng</strong> cùng gói hỗ trợ lãi suất{' '}
              <strong className="text-[#78572F]">7,2%/năm</strong> cố định trong 2 năm.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Controls */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Down payment selection */}
              <div>
                <div className="flex justify-between text-xs sm:text-sm font-semibold mb-2.5">
                  <span className="text-[#3F2E1F]">Tỷ lệ vốn tự có chuẩn bị ban đầu</span>
                  <span className="text-[#78572F] font-bold tabular-nums">{downPaymentPercent}% ({formatVND(downPayment)})</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[20, 30, 50, 70].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setDownPaymentPercent(pct)}
                      className={`py-2.5 px-3 text-xs font-semibold rounded-full border transition-all cursor-pointer tabular-nums ${
                        downPaymentPercent === pct
                          ? 'bg-[#3F2E1F] text-[#F4ECDD] border-[#3F2E1F] shadow-sm'
                          : 'bg-[#F4ECDD] text-[#66513D] border-[#CDB083]/70 hover:border-[#9A7340] hover:text-[#3F2E1F]'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Loan Term Selection */}
              <div>
                <div className="flex justify-between text-xs sm:text-sm font-semibold mb-2.5">
                  <span className="text-[#3F2E1F]">Thời gian vay vốn ngân hàng</span>
                  <span className="text-[#78572F] font-bold tabular-nums">{loanYears} Năm ({numberOfMonths} tháng)</span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[5, 10, 15, 20, 25].map((years) => (
                    <button
                      key={years}
                      type="button"
                      onClick={() => setLoanYears(years)}
                      className={`py-2.5 px-2 text-xs font-semibold rounded-full border transition-all cursor-pointer tabular-nums ${
                        loanYears === years
                          ? 'bg-[#3F2E1F] text-[#F4ECDD] border-[#3F2E1F] shadow-sm'
                          : 'bg-[#F4ECDD] text-[#66513D] border-[#CDB083]/70 hover:border-[#9A7340] hover:text-[#3F2E1F]'
                      }`}
                    >
                      {years} Năm
                    </button>
                  ))}
                </div>
              </div>

              {/* Loan parameters reminder */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#F4ECDD] border border-[#CDB083] text-xs text-[#3F2E1F] space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="text-[#66513D]">Giá trị sản phẩm tham chiếu:</span>
                  <strong className="font-bold text-[#3F2E1F] tabular-nums">{formatVND(housePrice)}</strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#66513D]">Số tiền ngân hàng cho vay:</span>
                  <strong className="font-bold text-[#3F2E1F] tabular-nums">{formatVND(loanAmount)}</strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#66513D]">Lãi suất hỗ trợ ưu đãi:</span>
                  <strong className="font-bold text-[#9A7340]">7,2% / năm (Cố định 2 năm)</strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#66513D]">Cam kết thuê lại 2 năm:</span>
                  <strong className="font-bold text-[#3F2E1F] tabular-nums">~12.000.000 đ / tháng</strong>
                </div>
              </div>
            </div>

            {/* Results Card (Deep Earth Luxury Panel) */}
            <div className="relative overflow-hidden lg:col-span-5 bg-gradient-to-br from-[#2C1F14] via-[#3F2E1F] to-[#2C1F14] text-[#F4ECDD] p-6 sm:p-7 rounded-xl shadow-xl border border-[#CDB083]/50">
              <GeometricPatternOverlay variant="arch" tone="dark" opacityClass="opacity-[0.11]" />
              <div className="relative z-10">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#D6B56A] font-semibold block mb-1">
                Kết Quả Dự Tính Tài Chính
              </span>
              <h4 className="text-xl font-serif font-semibold text-[#F4ECDD] mb-6">
                Phương Án Sở Hữu Khu Đô Thị ARA
              </h4>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center pb-3 border-b border-[#CDB083]/20">
                  <span className="text-xs text-[#E6D5B8]">Vốn cần chuẩn bị ban đầu</span>
                  <span className="text-sm font-bold text-[#D6B56A] tabular-nums">
                    {formatVND(downPayment)}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-[#CDB083]/20">
                  <span className="text-xs text-[#E6D5B8]">Gốc + lãi ước tính hàng tháng</span>
                  <span className="text-sm font-bold text-[#F4ECDD] tabular-nums">
                    ~{formatVND(totalMonthlyPayment)}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-[#CDB083]/20">
                  <span className="text-xs text-[#E6D5B8]">Dòng tiền thuê bù trừ mỗi tháng</span>
                  <span className="text-sm font-bold text-[#D6B56A] tabular-nums">
                    - {formatVND(monthlyRentalIncome)}
                  </span>
                </div>

                <div className="pt-2">
                  <span className="text-xs text-[#E6D5B8] block mb-1 font-medium">
                    Thực tế trả góp mỗi tháng sau khi bù trừ:
                  </span>
                  <div className="text-3xl sm:text-4xl font-semibold text-[#D6B56A] font-serif tabular-nums">
                    {formatVND(netMonthlyPayment)}
                  </div>
                  <span className="text-[11px] text-[#CDB083]/85 block mt-1.5 leading-relaxed">
                    *Ước tính căn cứ nhà phố 2,5 Tỷ đồng và gói lãi suất ưu đãi 7,2%/năm cố định 2 năm; mức thực tế tùy hồ sơ giải ngân từng ngân hàng.
                  </span>
                </div>
              </div>

              <a
                href={PROJECT_DETAILS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-gradient-to-r from-[#9A7340] via-[#B88D4F] to-[#9A7340] hover:brightness-110 text-[#FAF6EE] font-semibold text-xs rounded-full shadow-lg transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer border border-[#D6B56A]/35"
              >
                <span>Nhận Bảng Lập Lịch Trả Nợ Chi Tiết</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
