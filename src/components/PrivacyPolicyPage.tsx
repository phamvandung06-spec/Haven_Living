import React from 'react';
import { ChevronRight, ShieldCheck, Phone } from 'lucide-react';
import { ADVISOR_PROFILE, SITE_LAST_UPDATED } from '../data/seoConfig';
import { PROJECT_DETAILS } from '../data/projectData';

interface PrivacyPolicyPageProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#F4ECDD] text-[#3F2E1F]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <span className="text-[#9A7340] font-semibold">Chính sách bảo mật &amp; Điều khoản</span>
        </nav>

        <header className="mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#9A7340] uppercase mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Minh Bạch &amp; Bảo Vệ Người Dùng</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3F2E1F] leading-tight mb-3">
            Chính Sách Bảo Mật &amp; Cơ Chế Minh Bạch Thông Tin
          </h1>
          <p className="text-xs text-[#705B45]">Cập nhật lần cuối: {SITE_LAST_UPDATED}</p>
        </header>

        <div className="bg-[#FAF6EE] border border-[#CDB083]/85 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8 text-sm sm:text-[15px] text-[#4E3B2A] leading-[1.82]">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#3F2E1F]">
              1. Tuyên bố vai trò vận hành website (Miễn trừ trách nhiệm)
            </h2>
            <p>{ADVISOR_PROFILE.editorialNotice}</p>
            <p>
              Trên toàn bộ website, các hình ảnh phối cảnh 3D đều được chú thích rõ là <strong>Phối cảnh minh họa</strong>, tách biệt với <strong>Ảnh chụp thực tế</strong> ghi nhận tại công trường. Các mức giá, chương trình chiết khấu và chính sách hỗ trợ lãi suất đều có thể thay đổi theo từng thời điểm mở bán; điều khoản pháp lý có hiệu lực cao nhất luôn căn cứ theo Hợp đồng mua bán và văn bản chính thức của Chủ đầu tư / Ngân hàng đối tác.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#3F2E1F]">
              2. Chính sách bảo mật thông tin khách hàng
            </h2>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                <strong>Mục đích thu thập:</strong> Họ tên, số điện thoại và nhu cầu quan tâm do khách hàng tự nguyện cung cấp qua biểu mẫu tư vấn chỉ được dùng để gửi tài liệu dự án, giải đáp thắc mắc và hỗ trợ lịch tham quan Khu Đô Thị ARA Bình Minh.
              </li>
              <li>
                <strong>Cam kết không chia sẻ dữ liệu:</strong> Chúng tôi không bán, trao đổi hoặc chuyển giao dữ liệu cá nhân của khách hàng cho bên thứ ba phục vụ mục đích quảng cáo ngoài phạm vi tư vấn dự án.
              </li>
              <li>
                <strong>Bảo vệ quyền riêng tư trong phân tích truy cập:</strong> Công cụ thống kê truy cập (nếu kích hoạt) chỉ ghi nhận dữ liệu ẩn danh về lượt xem trang và lượt nhấn nút tương tác, tuyệt đối không gửi số điện thoại, họ tên hay email khách hàng.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#3F2E1F]">
              3. Điều khoản sử dụng &amp; Quyền sở hữu nội dung
            </h2>
            <p>
              Người dùng được phép tham khảo, chia sẻ đường dẫn bài viết trên khudothiara.com.vn cho mục đích tìm hiểu thông tin bất động sản. Mọi trích dẫn phân tích chuyên môn vui lòng ghi rõ nguồn.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#3F2E1F]">
              4. Cơ chế cập nhật, phản hồi và đính chính thông tin
            </h2>
            <p>
              Nếu quý khách hàng, đối tác hoặc đại diện chủ đầu tư phát hiện bất kỳ thông số nào cần cập nhật mới theo giai đoạn bán hàng hoặc cần đính chính, vui lòng liên hệ trực tiếp để chúng tôi xác minh và điều chỉnh kịp thời trong vòng 24 giờ làm việc:
            </p>
            <div className="p-4 rounded-xl bg-[#F4ECDD] border border-[#CDB083]/70 text-xs sm:text-sm space-y-1">
              <p><strong>Người phụ trách nội dung:</strong> {ADVISOR_PROFILE.name} ({ADVISOR_PROFILE.agency})</p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#9A7340]" />
                <span>Hotline / Zalo tiếp nhận phản hồi: </span>
                <a href={`tel:${PROJECT_DETAILS.hotline.replace(/\s+/g, '')}`} className="font-bold text-[#78572F] underline">
                  {PROJECT_DETAILS.hotlineDisplay}
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
