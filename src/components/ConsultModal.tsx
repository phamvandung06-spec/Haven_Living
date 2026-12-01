import React, { useState, useEffect } from 'react';
import { X, Send, Phone, CheckCircle, ShieldCheck } from 'lucide-react';
import { PROJECT_DETAILS } from '../data/projectData';
import { trackSeoEvent } from '../utils/analytics';

interface ConsultModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultModal: React.FC<ConsultModalProps> = ({ isOpen, onClose }) => {
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Nhà phố hoàn thiện 1 trệt 2 lầu');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullname.trim()) {
      setErrorMsg('Vui lòng nhập họ và tên của bạn.');
      return;
    }
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!cleanPhone || cleanPhone.length < 9) {
      setErrorMsg('Vui lòng nhập số điện thoại hợp lệ.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      trackSeoEvent('submit_consult_form', {
        source_section: 'consult_modal',
        interest_type: interest,
      });
    }, 600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C1F14]/75 backdrop-blur-sm p-4 transition-all duration-300"
      onClick={onClose}
    >
      {/* Matching theara.vn .contact-modal-window: Sand background & Sand Gold border */}
      <div
        className="relative w-full max-w-lg bg-[#F4ECDD] border border-[#CDB083] rounded-xl p-6 sm:p-8 text-[#3F2E1F] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#66513D] hover:text-[#3F2E1F] rounded-full bg-[#E6D5B8] hover:bg-[#CDB083]/60 transition-colors cursor-pointer"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 bg-[#3F2E1F] text-[#D6B56A] rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif font-semibold text-[#3F2E1F] mb-2">Đăng Ký Thành Công!</h3>
            <p className="text-xs sm:text-sm text-[#66513D] mb-6 leading-relaxed">
              Cảm ơn <strong className="text-[#3F2E1F]">{fullname}</strong> đã gửi yêu cầu. Bộ phận tư vấn của Khu Đô Thị ARA
              sẽ gọi đến số <strong className="text-[#3F2E1F]">{phone}</strong> để cung cấp bảng giá và chính sách ưu đãi trong ít phút.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                className="py-3 px-6 text-xs font-semibold text-[#F4ECDD] bg-[#3F2E1F] hover:bg-[#9A7340] rounded-full transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#D6B56A]" />
                <span className="tabular-nums">Gọi Hotline: {PROJECT_DETAILS.hotlineDisplay}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="py-3 px-5 text-xs font-semibold text-[#3F2E1F] bg-[#E6D5B8] border border-[#CDB083] rounded-full hover:border-[#9A7340] transition-colors cursor-pointer"
              >
                Đóng cửa sổ
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7340] mb-1.5">
                Tài Liệu Khu Đô Thị ARA
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#3F2E1F]">
                Đăng Ký Nhận Báo Giá & Ưu Đãi
              </h3>
              <p className="text-xs text-[#66513D] mt-1">
                Nhận bảng giá, tài liệu dự án và lịch trình xem sa bàn thực tế.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 mb-4 rounded-lg bg-red-50 border border-red-300 text-red-800 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#3F2E1F] mb-1">
                  Họ và tên của bạn <span className="text-[#9A7340]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Nguyễn Văn A"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  className="w-full bg-[#FAF6EE] border border-[#CDB083] rounded-lg px-4 py-3 text-sm text-[#3F2E1F] placeholder-[#705B45]/70 focus:outline-none focus:ring-2 focus:ring-[#9A7340] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3F2E1F] mb-1">
                  Số điện thoại nhận báo giá <span className="text-[#9A7340]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="0989 xxx xxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#FAF6EE] border border-[#CDB083] rounded-lg px-4 py-3 text-sm text-[#3F2E1F] placeholder-[#705B45]/70 focus:outline-none focus:ring-2 focus:ring-[#9A7340] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3F2E1F] mb-1">
                  Nhu cầu quan tâm
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full bg-[#FAF6EE] border border-[#CDB083] rounded-lg px-4 py-3 text-sm text-[#3F2E1F] focus:outline-none focus:ring-2 focus:ring-[#9A7340] focus:border-transparent transition-all"
                >
                  <option value="Nhà phố hoàn thiện 1 trệt 2 lầu">Nhà phố hoàn thiện (Từ 2,5 tỷ)</option>
                  <option value="Shophouse kinh doanh">Shophouse thương mại</option>
                  <option value="Đất nền phân lô">Đất nền phân lô</option>
                  <option value="Đăng ký đi xem thực tế">Đón xe tham quan thực tế dự án</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#3F2E1F] hover:bg-[#9A7340] text-[#F4ECDD] font-semibold text-xs uppercase tracking-wider rounded-full shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Đang xử lý...</span>
                  ) : (
                    <>
                      <span>GỬI YÊU CẦU BÁO GIÁ</span>
                      <Send className="w-3.5 h-3.5 text-[#D6B56A]" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#705B45] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#9A7340]" />
                <span>Cam kết bảo mật thông tin tuyệt đối</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
