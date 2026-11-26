import React, { useState } from 'react';
import {
  Send,
  Phone,
  CheckCircle,
  ShieldCheck,
  MessageSquare,
  User,
  Mail,
} from 'lucide-react';
import { PROJECT_DETAILS } from '../data/projectData';

export const LeadForm: React.FC = () => {
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Nhà phố hoàn thiện 1 trệt 2 lầu');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullname.trim()) {
      setErrorMsg('Vui lòng nhập Họ và Tên của bạn.');
      return;
    }

    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!cleanPhone || cleanPhone.length < 9 || cleanPhone.length > 11) {
      setErrorMsg('Vui lòng nhập số điện thoại hợp lệ để phòng kinh doanh liên hệ.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      try {
        const existingLeads = JSON.parse(localStorage.getItem('ara_leads') || '[]');
        existingLeads.push({
          fullname,
          phone,
          email,
          interest,
          note,
          date: new Date().toISOString(),
        });
        localStorage.setItem('ara_leads', JSON.stringify(existingLeads));
      } catch (err) {
        console.error(err);
      }
    }, 800);
  };

  return (
    <section id="dang-ky" className="py-20 bg-[#F4ECDD] text-[#3F2E1F] relative overflow-hidden">
      <div className="absolute inset-0 ara-lattice-bg opacity-50 pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* theara.vn inspired ivory card with top bronze accent border */}
        <div className="bg-[#FAF6EE] border border-[#CDB083] border-t-4 border-t-[#9A7340] rounded-xl p-6 sm:p-10 lg:p-12 shadow-xl">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-2">
              Đăng Ký Thông Tin Chính Thức
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] font-serif tracking-tight text-balance leading-tight">
              Nhận Tư Vấn & Bảng Giá Khu Đô Thị ARA
            </h2>
            <p className="mt-3 text-[#66513D] text-xs sm:text-sm leading-relaxed text-balance">
              Quý khách vui lòng để lại thông tin bên dưới để nhận trọn bộ tài liệu pháp lý minh bạch, bảng giá chi tiết
              và chính sách ưu đãi chiết khấu 5% - 10% từ ban quản lý dự án.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#66513D]">
              <span>Hoặc liên hệ Hotline trực tiếp:</span>
              <a
                href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                className="font-bold text-[#3F2E1F] hover:text-[#9A7340] bg-[#E6D5B8] border border-[#CDB083] px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#9A7340]" />
                <span className="tabular-nums">{PROJECT_DETAILS.hotlineDisplay}</span>
              </a>
            </div>
          </div>

          {isSuccess ? (
            <div className="p-8 rounded-xl bg-[#F4ECDD] border border-[#CDB083] text-center max-w-lg mx-auto shadow-md">
              <div className="w-14 h-14 bg-[#3F2E1F] text-[#D6B56A] rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-[#3F2E1F] mb-2">Đăng Ký Thành Công!</h3>
              <p className="text-xs sm:text-sm text-[#66513D] mb-6 leading-relaxed">
                Cảm ơn <strong className="text-[#3F2E1F]">{fullname}</strong> đã quan tâm đến dự án Khu Đô Thị ARA.
                Chuyên viên tư vấn sẽ liên hệ lại qua số <strong className="text-[#3F2E1F]">{phone}</strong> trong vòng 15 phút để gửi trọn bộ thông tin và bảng giá.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsSuccess(false);
                    setFullname('');
                    setPhone('');
                    setNote('');
                  }}
                  className="px-5 py-2.5 text-xs font-semibold text-[#3F2E1F] bg-[#E6D5B8] border border-[#CDB083] rounded-full hover:border-[#9A7340] transition-colors cursor-pointer"
                >
                  Gửi thông tin khác
                </button>
                <a
                  href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                  className="px-6 py-2.5 text-xs font-semibold text-[#F4ECDD] bg-[#3F2E1F] hover:bg-[#9A7340] rounded-full transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D6B56A]" />
                  <span>Gọi Hotline Ngay</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-5">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-300 text-red-800 text-xs font-medium">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name */}
                <div>
                  <label className="block text-xs font-semibold text-[#3F2E1F] mb-1.5">
                    Họ và Tên <span className="text-[#9A7340]">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A7340]" />
                    <input
                      type="text"
                      required
                      placeholder="Nguyễn Văn A"
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                      className="w-full bg-[#F4ECDD]/70 border border-[#CDB083] rounded-lg pl-10 pr-4 py-3 text-sm text-[#3F2E1F] placeholder-[#705B45]/70 focus:outline-none focus:ring-2 focus:ring-[#9A7340] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Phone number */}
                <div>
                  <label className="block text-xs font-semibold text-[#3F2E1F] mb-1.5">
                    Số Điện Thoại <span className="text-[#9A7340]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A7340]" />
                    <input
                      type="tel"
                      required
                      placeholder="0989 xxx xxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#F4ECDD]/70 border border-[#CDB083] rounded-lg pl-10 pr-4 py-3 text-sm text-[#3F2E1F] placeholder-[#705B45]/70 focus:outline-none focus:ring-2 focus:ring-[#9A7340] focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-[#3F2E1F] mb-1.5">
                    Email nhận tài liệu (Không bắt buộc)
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A7340]" />
                    <input
                      type="email"
                      placeholder="email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#F4ECDD]/70 border border-[#CDB083] rounded-lg pl-10 pr-4 py-3 text-sm text-[#3F2E1F] placeholder-[#705B45]/70 focus:outline-none focus:ring-2 focus:ring-[#9A7340] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Product Interest */}
                <div>
                  <label className="block text-xs font-semibold text-[#3F2E1F] mb-1.5">
                    Sản phẩm quý khách quan tâm
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full bg-[#F4ECDD]/70 border border-[#CDB083] rounded-lg px-4 py-3 text-sm text-[#3F2E1F] focus:outline-none focus:ring-2 focus:ring-[#9A7340] focus:border-transparent transition-all"
                  >
                    <option value="Nhà phố hoàn thiện 1 trệt 2 lầu">Nhà phố hoàn thiện 1 trệt 2 lầu (Từ 2,3 - 2,5 tỷ)</option>
                    <option value="Shophouse kinh doanh mặt tiền">Shophouse kinh doanh mặt tiền</option>
                    <option value="Đất nền phân lô">Đất nền phân lô</option>
                    <option value="Tư vấn gói vay ngân hàng">Tư vấn gói vay 7,2%/năm & lịch trả nợ</option>
                    <option value="Đăng ký đi xem thực tế dự án">Đăng ký xe tham quan thực tế miễn phí</option>
                  </select>
                </div>
              </div>

              {/* Note / Message */}
              <div>
                <label className="block text-xs font-semibold text-[#3F2E1F] mb-1.5">
                  Ghi chú tư vấn (Báo giá, câu hỏi thêm...)
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-[#9A7340]" />
                  <textarea
                    rows={3}
                    placeholder="Ví dụ: Tôi muốn nhận bảng giá căn góc, quan tâm gói vay 20 năm..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full bg-[#F4ECDD]/70 border border-[#CDB083] rounded-lg pl-10 pr-4 py-3 text-sm text-[#3F2E1F] placeholder-[#705B45]/70 focus:outline-none focus:ring-2 focus:ring-[#9A7340] focus:border-transparent transition-all resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-full font-semibold text-xs sm:text-sm uppercase tracking-wider bg-[#3F2E1F] hover:bg-[#9A7340] text-[#F4ECDD] shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Đang gửi thông tin...</span>
                  ) : (
                    <>
                      <span>GỬI THÔNG TIN ĐĂNG KÝ NGAY</span>
                      <Send className="w-4 h-4 text-[#D6B56A]" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-[#705B45] text-center pt-2">
                <ShieldCheck className="w-4 h-4 text-[#9A7340] shrink-0" />
                <span>Bảo mật 100% thông tin khách hàng · Tư vấn trực tiếp từ ban quản lý</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
