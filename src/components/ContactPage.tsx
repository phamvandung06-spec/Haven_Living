import React, { useState } from 'react';
import {
  ChevronRight,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ShieldCheck,
  Send,
  CheckCircle,
  UserCheck,
} from 'lucide-react';
import { PROJECT_DETAILS } from '../data/projectData';
import { ADVISOR_PROFILE } from '../data/seoConfig';
import { trackSeoEvent } from '../utils/analytics';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Nhận bảng giá & lịch thanh toán');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullname.trim()) {
      setErrorMsg('Vui lòng nhập họ và tên của bạn.');
      return;
    }
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!cleanPhone || cleanPhone.length < 9) {
      setErrorMsg('Vui lòng nhập số điện thoại hợp lệ (tối thiểu 9 chữ số).');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      trackSeoEvent('submit_consult_form', {
        source_section: '/lien-he',
        interest_type: interest,
      });
    }, 500);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#F4ECDD] text-[#3F2E1F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#705B45] mb-6"
        >
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="hover:text-[#9A7340] transition-colors font-medium"
          >
            Trang chủ
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#CDB083]" />
          <span className="text-[#9A7340] font-semibold">Liên hệ tư vấn</span>
        </nav>

        <header className="max-w-3xl mb-12">
          <span className="block text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            Kết Nối Trực Tiếp Chuyên Viên Tư Vấn
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] leading-tight mb-4">
            Liên Hệ Tư Vấn &amp; Tham Quan Thực Tế Khu Đô Thị ARA
          </h1>
          <p className="text-sm sm:text-base text-[#66513D] leading-relaxed">
            Kết nối trực tiếp với chuyên viên tư vấn Phạm Văn Dũng – Địa ốc Á Châu để nhận bảng giá cập nhật, sơ đồ mặt bằng chi tiết, thông tin pháp lý và đặt lịch tham quan thực tế dự án Khu Đô Thị ARA Bình Minh tại Chánh Phú Hòa.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Advisor Info & Transparency */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#2C1F14] via-[#3F2E1F] to-[#2C1F14] text-[#F4ECDD] border border-[#CDB083]/45 shadow-xl">
              <div className="flex items-center gap-4 mb-5">
                <img
                  src={ADVISOR_PROFILE.avatar}
                  alt="Phạm Văn Dũng - Phó Phòng Kinh Doanh tư vấn dự án Khu Đô Thị ARA Bình Minh"
                  width={80}
                  height={80}
                  className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#D6B56A] bg-[#24180F]"
                />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D6B56A] block">
                    Chuyên Viên Phụ Trách
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-[#FAF6EE]">
                    {ADVISOR_PROFILE.name}
                  </h2>
                  <p className="text-xs text-[#E6D5B8]">{ADVISOR_PROFILE.role}</p>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#E6D5B8] border-t border-[#CDB083]/25 pt-4">
                <div className="flex items-start gap-2.5">
                  <UserCheck className="w-4 h-4 text-[#D6B56A] shrink-0 mt-0.5" />
                  <span>{ADVISOR_PROFILE.agency} · {ADVISOR_PROFILE.experience}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D6B56A] shrink-0 mt-0.5" />
                  <span>Khu vực dự án: {PROJECT_DETAILS.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#D6B56A] shrink-0" />
                  <span>Thời gian tiếp đón tham quan: {ADVISOR_PROFILE.workingHours}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`}
                  onClick={() => trackSeoEvent('click_hotline', { source_section: '/lien-he' })}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-gradient-to-r from-[#D6B56A] to-[#C89D4E] text-[#2C1F14] font-bold text-xs uppercase tracking-wider"
                >
                  <Phone className="w-4 h-4" />
                  <span className="tabular-nums">{PROJECT_DETAILS.hotlineDisplay}</span>
                </a>
                <a
                  href={PROJECT_DETAILS.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSeoEvent('click_zalo', { source_section: '/lien-he' })}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#FAF6EE]/10 hover:bg-[#FAF6EE]/20 border border-[#D6B56A]/60 text-[#FAF6EE] font-semibold text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="w-4 h-4 text-[#D6B56A]" />
                  <span>Chat Zalo</span>
                </a>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#CDB083]/85 text-xs text-[#5A4430] leading-relaxed">
              <strong className="block text-[#3F2E1F] mb-1">Tuyên bố minh bạch vai trò</strong>
              <p>{ADVISOR_PROFILE.editorialNotice}</p>
            </div>
          </div>

          {/* Right: Interactive Consultation Form */}
          <div className="lg:col-span-7 bg-[#FAF6EE] rounded-2xl border border-[#CDB083] p-6 sm:p-8 shadow-sm">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 bg-[#3F2E1F] text-[#D6B56A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3F2E1F] mb-2">
                  Đã Tiếp Nhận Yêu Cầu Tư Vấn
                </h2>
                <p className="text-sm text-[#66513D] max-w-md mx-auto mb-6 leading-relaxed">
                  Cảm ơn <strong className="text-[#3F2E1F]">{fullname}</strong>. Chuyên viên tư vấn sẽ liên hệ sớm qua số điện thoại bạn đã đăng ký hoặc bạn có thể nhắn trực tiếp qua Zalo để nhận tài liệu ngay lập tức.
                </p>
                <a
                  href={PROJECT_DETAILS.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3F2E1F] hover:bg-[#9A7340] text-[#FAF6EE] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D6B56A]" />
                  <span>Nhận Tài Liệu Ngay Qua Zalo</span>
                </a>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3F2E1F] mb-2">
                  Đăng Ký Nhận Tài Liệu &amp; Đặt Lịch Tham Quan
                </h2>
                <p className="text-xs sm:text-sm text-[#66513D] mb-6">
                  Điền thông tin bên dưới để nhận bảng giá dự kiến, sơ đồ mặt bằng hoặc đăng ký xe đưa đón tham quan thực tế dự án.
                </p>

                {errorMsg && (
                  <div className="p-3 mb-4 rounded-lg bg-red-50 border border-red-300 text-red-800 text-xs font-medium">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#3F2E1F] mb-1.5">
                        Họ và tên <span className="text-[#9A7340]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        placeholder="Ví dụ: Nguyễn Văn A"
                        className="w-full bg-[#F4ECDD]/60 border border-[#CDB083] rounded-lg px-4 py-3 text-sm text-[#3F2E1F] focus:outline-none focus:ring-2 focus:ring-[#9A7340]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#3F2E1F] mb-1.5">
                        Số điện thoại / Zalo <span className="text-[#9A7340]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09xx xxx xxx"
                        className="w-full bg-[#F4ECDD]/60 border border-[#CDB083] rounded-lg px-4 py-3 text-sm text-[#3F2E1F] focus:outline-none focus:ring-2 focus:ring-[#9A7340]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-interest" className="block text-xs font-semibold text-[#3F2E1F] mb-1.5">
                      Thông tin bạn cần hỗ trợ
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-[#F4ECDD]/60 border border-[#CDB083] rounded-lg px-4 py-3 text-sm text-[#3F2E1F] focus:outline-none focus:ring-2 focus:ring-[#9A7340]"
                    >
                      <option value="Nhận bảng giá & lịch thanh toán">Nhận bảng giá dự kiến &amp; 4 phương án thanh toán</option>
                      <option value="Nhận sơ đồ mặt bằng chi tiết">Nhận file sơ đồ mặt bằng 19,3 ha độ phân giải cao</option>
                      <option value="Kiểm tra thông tin pháp lý">Tư vấn &amp; đối chiếu hồ sơ pháp lý Khu nhà ở Bình Minh</option>
                      <option value="Đăng ký tham quan thực tế">Đăng ký tham quan công trường &amp; nhà thực tế miễn phí</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-note" className="block text-xs font-semibold text-[#3F2E1F] mb-1.5">
                      Ghi chú thêm (không bắt buộc)
                    </label>
                    <textarea
                      id="contact-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Ví dụ: Quan tâm căn góc, hướng Đông Nam hoặc phương án vay Vietbank 70%..."
                      className="w-full bg-[#F4ECDD]/60 border border-[#CDB083] rounded-lg px-4 py-3 text-sm text-[#3F2E1F] focus:outline-none focus:ring-2 focus:ring-[#9A7340]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#3F2E1F] hover:bg-[#9A7340] text-[#F4ECDD] font-semibold text-xs uppercase tracking-wider rounded-full shadow-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Đang gửi thông tin...' : 'Gửi Yêu Cầu Tư Vấn'}</span>
                    <Send className="w-3.5 h-3.5 text-[#D6B56A]" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#705B45] text-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9A7340] shrink-0" />
                    <span>
                      Thông tin được bảo mật tuyệt đối theo{' '}
                      <a
                        href="/chinh-sach-bao-mat"
                        onClick={(e) => handleLink(e, '/chinh-sach-bao-mat')}
                        className="underline font-semibold text-[#78572F]"
                      >
                        Chính sách bảo mật
                      </a>
                      .
                    </span>
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
