/**
 * Dữ liệu nội dung chuyên sâu cho hệ thống trang Topic Cluster SEO đa trang.
 * Nguyên tắc:
 * - Mỗi trang có nội dung riêng biệt, chuyên sâu theo đúng search intent, KHÔNG sao chép nguyên trang chủ.
 * - Chỉ sử dụng thông tin có căn cứ từ dữ liệu dự án hiện có; phân biệt rõ thông tin đã xác nhận và dự kiến.
 */

export interface SubPageSection {
  id: string;
  heading: string;
  statusTag?: 'Thông tin dự án' | 'Thông tin dự kiến' | 'Phân tích chuyên môn';
  paragraphs: string[];
  bullets?: string[];
  table?: {
    caption: string;
    headers: [string, string];
    rows: [string, string][];
  };
}

export interface RelatedLink {
  label: string;
  href: string;
  desc: string;
}

export interface SubPageData {
  path: string;
  kicker: string;
  h1: string;
  leadSummary: string;
  heroImage?: {
    src: string;
    alt: string;
    caption: string;
    typeLabel: 'Phối cảnh minh họa' | 'Ảnh chụp thực tế (11/2026)' | 'Sơ đồ quy hoạch minh họa';
  };
  embedWidget?: 'masterplan' | 'policies' | 'progress-gallery';
  sections: SubPageSection[];
  relatedPages: RelatedLink[];
  relatedArticleSlugs: string[];
  ctaTitle: string;
  ctaDescription: string;
  ctaTrackingEvent: 'click_price_list' | 'click_masterplan' | 'click_legal_docs' | 'click_site_tour' | 'click_zalo';
}

export const SUB_PAGES_DATA: Record<string, SubPageData> = {
  '/tong-quan': {
    path: '/tong-quan',
    kicker: 'Tổng Quan Dự Án · Topic Hub',
    h1: 'Tổng Quan Khu Đô Thị ARA Bình Minh',
    leadSummary:
      'Khu Đô Thị ARA (tên pháp lý: Khu nhà ở Bình Minh) là dự án khu đô thị nhà phố quy hoạch đồng bộ 193.319,7 m² (19,3 ha) tại khu vực Chánh Phú Hòa, TP.HCM với 1.305 sản phẩm gồm nhà phố hoàn thiện 1 trệt 2 lầu, shophouse thương mại và 310 căn nhà ở xã hội thấp tầng do Địa Ốc Bình Minh làm chủ đầu tư.',
    heroImage: {
      src: '/images/tong-quan-khu-do-thi-ara.webp',
      alt: 'Phối cảnh minh họa tổng quan Khu Đô Thị ARA Bình Minh quy mô 19,3 ha tại Chánh Phú Hòa',
      caption: 'Tổng thể quy hoạch Khu Đô Thị ARA Bình Minh định hướng đô thị sinh thái xanh, hạ tầng đồng bộ.',
      typeLabel: 'Phối cảnh minh họa',
    },
    sections: [
      {
        id: 'thong-so-cot-loi',
        heading: '1. Bảng thông số kỹ thuật tổng quan Khu Đô Thị ARA Bình Minh',
        statusTag: 'Thông tin dự án',
        paragraphs: [
          'Để khách hàng dễ đối chiếu khi tìm hiểu dự án, bảng dưới đây tổng hợp đầy đủ các chỉ tiêu quy hoạch và thông tin cơ bản hiện có của Khu Đô Thị ARA Bình Minh.',
        ],
        table: {
          caption: 'Thông số tổng quan Khu Đô Thị ARA Bình Minh (Khu nhà ở Bình Minh)',
          headers: ['Hạng Mục', 'Chi Tiết Dự Án'],
          rows: [
            ['Tên thương mại', 'Khu Đô Thị ARA Bình Minh (Khu Đô Thị ARA)'],
            ['Tên pháp lý quy hoạch', 'Khu nhà ở Bình Minh'],
            ['Chủ đầu tư', 'Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh'],
            ['Vị trí', 'Chánh Phú Hòa, mặt tiền trục ĐT741 – đường NE3 (22m), liền kề VSIP 2 & Vành Đai 4, TP.HCM'],
            ['Tổng diện tích quy hoạch', '193.319,7 m² (19,3 ha)'],
            ['Tổng số sản phẩm', '1.305 sản phẩm (nhà phố liền kề, shophouse thương mại và 310 căn nhà ở xã hội thấp tầng)'],
            ['Mật độ xây dựng', '48% – 59,5%'],
            ['Diện tích phân lô', '60m² – 100m² (căn góc linh hoạt tới 120m²)'],
            ['Quy cách xây dựng', 'Nhà 1 trệt 2 lầu bàn giao hoàn thiện'],
            ['Hạ tầng nội khu', 'Điện âm 100%, nước máy đô thị, đường trải nhựa 12m – 22m, vỉa hè cây xanh'],
            ['Mức giá dự kiến', 'Từ 2,5 tỷ đồng/căn (tùy vị trí và diện tích cụ thể)'],
            ['Tiến độ bàn giao dự kiến', 'Hạ tầng đã hiện hữu · Bàn giao nhà theo phân khu dự kiến Quý IV/2026 – 2027'],
          ],
        },
      },
      {
        id: 'dinh-huong-do-thi-sinh-thai',
        heading: '2. Định hướng quy hoạch đô thị sinh thái và giá trị sống bền vững',
        statusTag: 'Phân tích chuyên môn',
        paragraphs: [
          'Thay vì phân lô thuần túy, quy hoạch Khu Đô Thị ARA Bình Minh hướng đến mô hình khu dân cư hoàn chỉnh có nhà xây sẵn đồng bộ 1 trệt 2 lầu. Điều này giúp hình thành diện mạo khu phố khang trang ngay khi cư dân dọn về ở, hạn chế tình trạng xây dựng manh mún kéo dài nhiều năm.',
          'Quỹ đất được cân đối giữa đất ở, trục thương mại mặt tiền đường lớn, công viên trung tâm, trường mầm non nội khu và hệ thống giao thông bàn cờ 12m – 22m nhằm tối ưu thông gió tự nhiên và khả năng lưu thông nội khu.',
        ],
        bullets: [
          'Hạ tầng ngầm hóa toàn bộ lưới điện và cáp viễn thông, nâng cao an toàn và thẩm mỹ tuyến phố.',
          'Bao bọc bởi khu dân cư hiện hữu Chánh Phú Hòa, dễ dàng hình thành nhịp sống thương mại sớm.',
          'Đa dạng phân khúc sản phẩm phục vụ cả nhu cầu an cư gia đình trẻ, kinh doanh shophouse và nhu cầu nhà ở xã hội.',
        ],
      },
    ],
    relatedPages: [
      { label: 'Vị trí & Kết nối', href: '/vi-tri', desc: 'Phân tích trục ĐT741, NE3, VSIP 2 và Vành Đai 4' },
      { label: 'Mặt bằng tổng thể', href: '/mat-bang', desc: 'Xem sơ đồ quy hoạch 19,3 ha có phóng to/thu nhỏ' },
      { label: 'Bảng giá & Chính sách', href: '/bang-gia', desc: 'Giá dự kiến 2,5 tỷ & 4 phương án thanh toán' },
      { label: 'Pháp lý dự án', href: '/phap-ly', desc: 'Quy hoạch 1/500 & hướng dẫn kiểm tra hồ sơ' },
    ],
    relatedArticleSlugs: [
      'khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu',
      'co-nen-mua-nha-pho-khu-do-thi-ara-binh-minh',
    ],
    ctaTitle: 'Nhận Hồ Sơ Giới Thiệu Tổng Quan Khu Đô Thị ARA Bình Minh',
    ctaDescription:
      'Gửi yêu cầu qua Zalo hoặc Hotline để nhận bộ brochure tổng quan, sơ đồ phân khu và giải đáp trực tiếp từ chuyên viên tư vấn.',
    ctaTrackingEvent: 'click_zalo',
  },

  '/vi-tri': {
    path: '/vi-tri',
    kicker: 'Vị Trí & Hạ Tầng Kết Nối',
    h1: 'Vị Trí Khu Đô Thị ARA Bình Minh & Kết Nối Giao Thông',
    leadSummary:
      'Khu Đô Thị ARA Bình Minh tọa lạc tại Chánh Phú Hòa, TP.HCM — ngay mặt tiền trục ĐT741 và tuyến đường NE3 (lộ giới 22m), kết nối trực tiếp KCN VSIP 2 (~5 phút), Thành phố Mới (~8 phút), cụm KCN Mỹ Phước 3 và tuyến Vành Đai 4 liên vùng phía Nam.',
    heroImage: {
      src: '/images/vi-tri-ara-binh-minh.webp',
      alt: 'Bản đồ minh họa vị trí Khu Đô Thị ARA Bình Minh tại Chánh Phú Hòa kết nối ĐT741, VSIP 2 và Vành Đai 4',
      caption: 'Sơ đồ liên kết vùng từ Khu Đô Thị ARA Bình Minh đến các tuyến giao thông và khu công nghiệp trọng điểm.',
      typeLabel: 'Sơ đồ quy hoạch minh họa',
    },
    sections: [
      {
        id: 'tuyen-giao-thong-huyet-mach',
        heading: '1. Các trục giao thông chiến lược bao quanh Khu Đô Thị ARA',
        statusTag: 'Thông tin dự án',
        paragraphs: [
          'Giá trị của bất động sản liền thổ phụ thuộc lớn vào khả năng tiếp cận các trục đường liên vùng và trung tâm việc làm. Vị trí Khu Đô Thị ARA Bình Minh nằm tại điểm giao thoa của nhiều tuyến giao thông hiện hữu lẫn quy hoạch trọng điểm:',
        ],
        table: {
          caption: 'Các tuyến giao thông kết nối chính từ Khu Đô Thị ARA Bình Minh',
          headers: ['Tuyến Giao Thông', 'Vai Trò Kết Nối'],
          rows: [
            ['Trục ĐT741 (Nguyễn Văn Thành)', 'Tuyến giao thương huyết mạch đang khai thác, kết nối khu vực phía Bắc TP.HCM và các trung tâm đô thị – công nghiệp.'],
            ['Đường NE3 (Lộ giới 22m)', 'Trục ngang kết nối trực tiếp giữa cụm KCN Mỹ Phước 1-2-3-4 ở phía Tây với KCN VSIP 2 Mở Rộng ở phía Đông.'],
            ['Tuyến Vành Đai 4', 'Dự án liên kết vùng trọng điểm kết nối 5 địa phương: Đồng Nai – Bình Dương – TP.HCM – Long An – Bà Rịa Vũng Tàu.'],
            ['Đường Song Hành (21m) & Trục ĐT25', 'Mở rộng hướng di chuyển sang khu vực Vĩnh Tân, VSIP 2 và trục kết nối Sài Gòn – Lộc Ninh.'],
          ],
        },
      },
      {
        id: 'thoi-gian-di-chuyen-thuc-te',
        heading: '2. Thời gian di chuyển tham khảo đến các điểm trọng yếu',
        statusTag: 'Phân tích chuyên môn',
        paragraphs: [
          'Nhờ tọa lạc giữa khu dân cư hiện hữu Chánh Phú Hòa, thời gian di chuyển từ Khu Đô Thị ARA đến các tiện ích dân sinh và cụm công nghiệp khá ngắn (tính theo điều kiện giao thông thông thoáng):',
        ],
        bullets: [
          'Khoảng 3 phút: Đến chợ Chánh Lưu, siêu thị Bách Hóa Xanh và hệ thống cửa hàng dân sinh.',
          'Khoảng 4 phút: Đến UBND phường và hệ thống trường học mầm non, tiểu học, THCS.',
          'Khoảng 5 phút: Đến KCN VSIP 2, KCN VSIP 2 Mở Rộng và kết nối nhanh KCN Mỹ Phước 3.',
          'Khoảng 6 – 7 phút: Tiếp cận trạm y tế, bệnh viện đa khoa khu vực và Đại học Quốc tế Miền Đông.',
          'Khoảng 8 phút: Đến Trung tâm Thành phố Mới, công viên 75ha và Trung tâm Thương mại Thế giới (WTC).',
        ],
      },
    ],
    relatedPages: [
      { label: 'Mặt bằng tổng thể', href: '/mat-bang', desc: 'Xem hướng đường NE3, ĐT741 trên sơ đồ 19,3 ha' },
      { label: 'Tiện ích dự án', href: '/tien-ich', desc: 'Chi tiết tiện ích nội khu và liên kết 3–8 phút' },
      { label: 'Tiến độ thực tế', href: '/tien-do', desc: 'Ảnh thực tế hạ tầng đường nhựa tại Chánh Phú Hòa' },
      { label: 'Liên hệ tham quan', href: '/lien-he', desc: 'Đặt lịch khảo sát vị trí thực tế cùng chuyên viên' },
    ],
    relatedArticleSlugs: [
      'vi-tri-khu-do-thi-ara-ket-noi-vsip-2-va-vanh-dai-4',
      'khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu',
    ],
    ctaTitle: 'Đặt Lịch Khảo Sát Vị Trí Thực Tế Khu Đô Thị ARA Bình Minh',
    ctaDescription:
      'Liên hệ chuyên viên tư vấn để nhận vị trí định vị đường đi và đăng ký lịch tham quan thực tế dự án tại Chánh Phú Hòa.',
    ctaTrackingEvent: 'click_site_tour',
  },

  '/bang-gia': {
    path: '/bang-gia',
    kicker: 'Bảng Giá & Chính Sách Tài Chính',
    h1: 'Bảng Giá Khu Đô Thị ARA Bình Minh & Chính Sách Thanh Toán',
    leadSummary:
      'Giá bán dự kiến nhà phố Khu Đô Thị ARA Bình Minh từ 2,5 tỷ đồng/căn 1 trệt 2 lầu hoàn thiện. Khách hàng có 4 phương án thanh toán (tổng chiết khấu tối đa 7,5%), gói vay Vietbank tối đa 70% lãi cố định 7,2%/năm (24 tháng đầu), ân hạn gốc 36 tháng và chính sách thuê lại 12 triệu/tháng áp dụng cho 50 căn đầu tiên.',
    embedWidget: 'policies',
    sections: [
      {
        id: 'co-cau-gia-ban-du-kien',
        heading: '1. Mặt bằng giá dự kiến và các yếu tố ảnh hưởng đến đơn giá từng căn',
        statusTag: 'Thông tin dự kiến',
        paragraphs: [
          'Mức giá tham chiếu hiện nay của nhà phố hoàn thiện 1 trệt 2 lầu tại Khu Đô Thị ARA Bình Minh khởi điểm từ khoảng 2,5 tỷ đồng/căn. Lưu ý đây là mức giá dự kiến tham khảo — giá bán chính thức của từng mã căn sẽ phụ thuộc vào giỏ hàng từng đợt mở bán và các thông số cụ thể:',
        ],
        bullets: [
          'Vị trí tuyến đường: Căn mặt tiền đường lớn NE3 (22m), đường D1 (16m–19,5m) hoặc shophouse thương mại có đơn giá khác biệt so với nhà phố nội khu đường 12m.',
          'Diện tích lô đất: Dao động phổ biến từ 60m² – 100m², riêng các lô góc 2 mặt tiền có thể lên đến 120m².',
          'Phương thức thanh toán: Lựa chọn thanh toán nhanh 70%, thanh toán nhanh 50%, vay ngân hàng hay thanh toán chuẩn 20 đợt sẽ quyết định mức chiết khấu trực tiếp.',
        ],
      },
      {
        id: 'luu-y-minh-bach-chinh-sach',
        heading: '2. Phân biệt rõ ưu đãi có điều kiện và chi phí cần dự trù',
        statusTag: 'Phân tích chuyên môn',
        paragraphs: [
          'Khi xem xét bảng giá ARA Bình Minh, người mua nên tách bạch giữa số tiền thanh toán theo giá trị hợp đồng và các chi phí phát sinh theo quy định (như thuế, lệ phí trước bạ, phí công chứng hoặc chi phí hoàn thiện nội thất bên trong khi nhận nhà).',
          'Đối với gói vay Vietbank 70%, mức lãi suất ưu đãi 7,2%/năm áp dụng cố định trong 24 tháng đầu và thời gian ân hạn gốc 36 tháng là công cụ hỗ trợ tốt cho giai đoạn đầu. Khách hàng cần trao đổi trực tiếp với nhân viên tín dụng ngân hàng về biên độ lãi suất sau thời gian ưu đãi để chủ động cân đối thu nhập.',
        ],
      },
    ],
    relatedPages: [
      { label: 'Nhà phố ARA 1 trệt 2 lầu', href: '/nha-pho-ara', desc: 'Chi tiết diện tích và tiêu chuẩn bàn giao nhà' },
      { label: 'Mặt bằng tổng thể', href: '/mat-bang', desc: 'Đối chiếu vị trí tuyến đường 12m – 22m' },
      { label: 'Pháp lý dự án', href: '/phap-ly', desc: 'Thông tin hồ sơ pháp lý và sổ hồng lâu dài' },
      { label: 'Liên hệ nhận bảng giá', href: '/lien-he', desc: 'Nhận bảng tính dòng tiền chi tiết theo mã căn' },
    ],
    relatedArticleSlugs: [
      'bai-toan-dong-tien-so-huu-nha-pho-ara-2-5-ty-lai-suat-7-2',
      'co-nen-mua-nha-pho-khu-do-thi-ara-binh-minh',
    ],
    ctaTitle: 'Nhận Bảng Giá Chi Tiết & Lịch Thanh Toán 20 Đợt Mới Nhất',
    ctaDescription:
      'Kết nối Zalo hoặc Hotline 0972.114.877 để nhận bảng giá cập nhật theo giỏ hàng hiện tại và bảng tính lịch trả góp Vietbank cá nhân hóa.',
    ctaTrackingEvent: 'click_price_list',
  },

  '/phap-ly': {
    path: '/phap-ly',
    kicker: 'Pháp Lý & Minh Bạch Giao Dịch',
    h1: 'Pháp Lý Khu Đô Thị ARA Bình Minh Gồm Những Gì?',
    leadSummary:
      'Khu Đô Thị ARA mang tên pháp lý là Khu nhà ở Bình Minh, do Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh làm chủ đầu tư. Dự án triển khai theo quy hoạch chi tiết 1/500, hạ tầng điện âm – đường nhựa 12m–22m đã hiện hữu và định hướng cấp sổ hồng riêng từng căn sở hữu lâu dài.',
    heroImage: {
      src: '/images/tien-do-xay-dung-ara-6.webp',
      alt: 'Ảnh chụp thực tế hạ tầng Khu Đô Thị ARA Bình Minh tại Chánh Phú Hòa',
      caption: 'Hạ tầng giao thông, cây xanh và công trường xây dựng thực tế tại dự án Khu nhà ở Bình Minh (Khu Đô Thị ARA).',
      typeLabel: 'Ảnh chụp thực tế (11/2026)',
    },
    sections: [
      {
        id: 'tong-hop-thong-tin-phap-ly',
        heading: '1. Các nhóm hồ sơ pháp lý cốt lõi tại Khu Đô Thị ARA Bình Minh',
        statusTag: 'Thông tin dự án',
        paragraphs: [
          'Trong giao dịch nhà ở hình thành trong tương lai hoặc nhà phố xây sẵn trong khu đô thị, tính minh bạch pháp lý là tiêu chí quan trọng nhất. Dưới đây là những thông tin pháp lý chính của dự án:',
        ],
        table: {
          caption: 'Tổng hợp hạng mục pháp lý dự án Khu Đô Thị ARA Bình Minh',
          headers: ['Hạng Mục Pháp Lý', 'Nội Dung Ghi Nhận'],
          rows: [
            ['Tên pháp lý dự án', 'Khu nhà ở Bình Minh'],
            ['Chủ đầu tư', 'Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh'],
            ['Quy hoạch chi tiết', 'Triển khai theo đồ án quy hoạch chi tiết tỷ lệ 1/500 trên quỹ đất 193.319,7 m² (19,3 ha)'],
            ['Hiện trạng hạ tầng', 'Đường trải nhựa 12m – 22m, hệ thống điện âm, nước máy và công viên trung tâm đã hiện hữu thực tế'],
            ['Hình thức sở hữu', 'Định hướng cấp sổ hồng riêng từng căn, sở hữu lâu dài theo quy định pháp luật hiện hành'],
            ['Đối tác tài chính', 'Ngân hàng Vietbank tham gia thẩm định và hỗ trợ cho vay vốn đối với khách hàng đủ điều kiện'],
          ],
        },
      },
      {
        id: 'quy-trinh-kiem-tra-ho-so-goc',
        heading: '2. Checklist 5 bước khách hàng nên tự kiểm tra trước khi ký hợp đồng',
        statusTag: 'Phân tích chuyên môn',
        paragraphs: [
          'Với vai trò kênh tư vấn độc lập và minh bạch, chúng tôi luôn khuyến nghị khách hàng không chỉ nghe giới thiệu mà cần trực tiếp kiểm tra hồ sơ gốc tại buổi làm việc hoặc tham quan dự án:',
        ],
        bullets: [
          'Đối chiếu tên pháp lý "Khu nhà ở Bình Minh" và thông tin pháp nhân chủ đầu tư trên văn bản phê duyệt quy hoạch 1/500.',
          'Kiểm tra giấy phép xây dựng hạ tầng / nhà ở tương ứng với phân khu dự kiến đặt mua.',
          'Xem kỹ dự thảo Hợp đồng mua bán: tiến độ đóng tiền 20 đợt, thời hạn bàn giao, tiêu chuẩn vật liệu bàn giao và mốc thời gian nộp hồ sơ cấp sổ hồng.',
          'Kiểm tra biên bản nghiệm thu hạ tầng kỹ thuật và điều kiện bán nhà ở hình thành trong tương lai theo luật kinh doanh bất động sản.',
          'Nếu vay vốn Vietbank, làm việc trực tiếp với cán bộ tín dụng để xác nhận hồ sơ thẩm định và biểu lãi suất thực tế.',
        ],
      },
    ],
    relatedPages: [
      { label: 'Chủ đầu tư dự án', href: '/chu-dau-tu', desc: 'Thông tin Công ty Địa Ốc Bình Minh & đối tác' },
      { label: 'Tiến độ xây dựng', href: '/tien-do', desc: 'Ảnh thực tế hạ tầng và công trường hiện tại' },
      { label: 'Bảng giá & Thanh toán', href: '/bang-gia', desc: 'Chi tiết chính sách và phương án vay Vietbank' },
      { label: 'Chính sách bảo mật', href: '/chinh-sach-bao-mat', desc: 'Cơ chế minh bạch & đính chính thông tin website' },
    ],
    relatedArticleSlugs: [
      'cap-nhat-tien-do-xay-dung-va-phap-ly-so-hong-khu-do-thi-ara',
      'co-nen-mua-nha-pho-khu-do-thi-ara-binh-minh',
    ],
    ctaTitle: 'Hỗ Trợ Đối Chiếu Bộ Hồ Sơ Pháp Lý Dự Án',
    ctaDescription:
      'Liên hệ chuyên viên Phạm Văn Dũng qua Hotline/Zalo 0972.114.877 để được sắp xếp lịch xem tài liệu pháp lý và khảo sát trực tiếp dự án.',
    ctaTrackingEvent: 'click_legal_docs',
  },

  '/chu-dau-tu': {
    path: '/chu-dau-tu',
    kicker: 'Chủ Đầu Tư & Hệ Sinh Thái Đối Tác',
    h1: 'Chủ Đầu Tư Khu Đô Thị ARA Bình Minh Là Ai?',
    leadSummary:
      'Chủ đầu tư Khu Đô Thị ARA (tên pháp lý: Khu nhà ở Bình Minh) là Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh. Quá trình triển khai dự án có sự đồng hành tài chính từ ngân hàng Vietbank cùng các đơn vị phân phối tư vấn như Địa ốc Á Châu.',
    heroImage: {
      src: '/images/khu-do-thi-ara-binh-minh.webp',
      alt: 'Phối cảnh minh họa tổng thể Khu Đô Thị ARA do Địa Ốc Bình Minh làm chủ đầu tư',
      caption: 'Dự án Khu Đô Thị ARA Bình Minh được quy hoạch đồng bộ trên quỹ đất 19,3 ha.',
      typeLabel: 'Phối cảnh minh họa',
    },
    sections: [
      {
        id: 'thong-tin-chu-dau-tu',
        heading: '1. Thông tin pháp nhân chủ đầu tư và cách đánh giá năng lực thực tế',
        statusTag: 'Thông tin dự án',
        paragraphs: [
          'Theo hồ sơ dự án, chủ đầu tư trực tiếp của Khu Đô Thị ARA (Khu nhà ở Bình Minh) là Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh.',
          'Thay vì chỉ đánh giá chủ đầu tư qua lời quảng cáo, thước đo khách quan và đáng tin cậy nhất đối với người mua nhà là hiện trạng đầu tư thực tế tại công trường: toàn bộ hạ tầng đường trải nhựa 12m – 22m, hệ thống điện âm, vỉa hè lát đá và công viên trung tâm tại ARA Bình Minh đã được thi công hiện hữu song song với các dãy nhà phố đang thành hình.',
        ],
      },
      {
        id: 'vai-tro-ngan-hang-va-don-vi-tu-van',
        heading: '2. Phân tách rõ vai trò Chủ đầu tư, Ngân hàng và Đơn vị tư vấn',
        statusTag: 'Phân tích chuyên môn',
        paragraphs: [
          'Để đảm bảo sự minh bạch tuyệt đối theo chuẩn E-E-A-T, khách hàng cần hiểu rõ vai trò từng bên tham gia dự án:',
        ],
        bullets: [
          'Chủ đầu tư (Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh): Đơn vị phát triển dự án, ký kết hợp đồng mua bán, chịu trách nhiệm xây dựng, bàn giao nhà và thực hiện thủ tục pháp lý ra sổ.',
          'Ngân hàng đối tác (Vietbank): Đơn vị thẩm định hồ sơ tín dụng và giải ngân khoản vay mua nhà lên đến 70% theo điều kiện tín dụng.',
          'Đơn vị phân phối & chuyên viên tư vấn (Phạm Văn Dũng – Phó Phòng Kinh Doanh, Địa ốc Á Châu): Kênh cung cấp thông tin, tư vấn bài toán tài chính, hướng dẫn tham quan thực tế và hỗ trợ khách hàng trong quá trình giao dịch. Website khudothiara.com.vn là kênh thông tin của chuyên viên tư vấn, không tự nhận là website chính thức của chủ đầu tư.',
        ],
      },
    ],
    relatedPages: [
      { label: 'Pháp lý dự án', href: '/phap-ly', desc: 'Chi tiết hồ sơ pháp lý Khu nhà ở Bình Minh' },
      { label: 'Tiến độ công trường', href: '/tien-do', desc: 'Kiểm chứng năng lực triển khai qua ảnh thực tế' },
      { label: 'Tổng quan dự án', href: '/tong-quan', desc: 'Thông số quy hoạch 19,3 ha và 1.305 sản phẩm' },
      { label: 'Liên hệ chuyên viên', href: '/lien-he', desc: 'Hồ sơ Phạm Văn Dũng – 5 năm kinh nghiệm thực chiến' },
    ],
    relatedArticleSlugs: [
      'cap-nhat-tien-do-xay-dung-va-phap-ly-so-hong-khu-do-thi-ara',
      'khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu',
    ],
    ctaTitle: 'Trao Đổi Trực Tiếp Cùng Chuyên Viên Tư Vấn Dự Án',
    ctaDescription:
      'Gọi 0972.114.877 hoặc nhắn Zalo để được giải đáp thẳng thắn về chủ đầu tư, hồ sơ pháp lý và lịch tham quan công trường thực tế.',
    ctaTrackingEvent: 'click_zalo',
  },

  '/mat-bang': {
    path: '/mat-bang',
    kicker: 'Mặt Bằng & Quy Hoạch Phân Khu',
    h1: 'Mặt Bằng Tổng Thể Khu Đô Thị ARA Bình Minh (19,3 ha)',
    leadSummary:
      'Mặt bằng tổng thể Khu Đô Thị ARA Bình Minh trải rộng trên quỹ đất 193.319,7 m² (19,3 ha) với 1.305 sản phẩm bố trí theo cấu trúc bàn cờ thông thoáng. Các tuyến đường nội bộ rộng 12m – 22m điện âm kết nối thẳng ra đường NE3 (22m), ĐT741 và cụm tiện ích công viên trung tâm.',
    embedWidget: 'masterplan',
    sections: [
      {
        id: 'cau-truc-quy-hoach-ban-co',
        heading: '1. Phân tích bố cục quy hoạch bàn cờ và các trục đường chính trên mặt bằng',
        statusTag: 'Thông tin dự án',
        paragraphs: [
          'Quan sát trực tiếp trên sơ đồ mặt bằng Khu Đô Thị ARA Bình Minh, dự án được chia mạch lạc qua các trục giao thông huyết mạch giúp hạn chế tối đa ngõ cụt và tăng giá trị khai thác thương mại cho từng dãy nhà:',
        ],
        bullets: [
          'Trục đường NE3 (lộ giới 22m): Tuyến huyết mạch cắt ngang trung tâm dự án, kết nối trực tiếp từ trục ĐT741 sang đường song hành hướng về KCN VSIP 2 Mở Rộng.',
          'Các tuyến trục chính nội khu như đường CPH82 (18m), đường D1 (16m – 19,5m), đường ĐT25 (17m): Đóng vai trò trục xương sống dẫn vào các block nhà phố và cụm tiện ích trung tâm.',
          'Các đường nhánh nội khu rộng 12m – 13m: Đảm bảo 2 làn ô tô tránh nhau thoải mái, kết hợp vỉa hè cây xanh và hệ thống điện âm 100%.',
        ],
      },
      {
        id: 'kinh-nghiem-chon-vi-tri-tren-mat-bang',
        heading: '2. Gợi ý chọn vị trí phù hợp theo mục đích an cư hay kinh doanh',
        statusTag: 'Phân tích chuyên môn',
        paragraphs: [
          'Tùy vào nhu cầu sử dụng thực tế, mỗi phân khu trên mặt bằng Khu Đô Thị ARA có thế mạnh riêng:',
        ],
        bullets: [
          'Ưu tiên kinh doanh / mở văn phòng / cho thuê mặt bằng: Nên tập trung các dãy shophouse bám trục NE3 (22m), đường D1 (16m–19,5m) hoặc các vị trí gần cổng vào và công viên trung tâm.',
          'Ưu tiên an cư yên tĩnh cho gia đình: Các dãy nhà phố đường nội khu gần công viên cây xanh, trường mầm non giúp hạn chế tiếng ồn xe lớn nhưng vẫn thuận tiện tiếp cận tiện ích chỉ vài bước chân.',
        ],
      },
    ],
    relatedPages: [
      { label: 'Nhà phố ARA 1 trệt 2 lầu', href: '/nha-pho-ara', desc: 'Chi tiết diện tích lô 60–100m² và kết cấu xây dựng' },
      { label: 'Bảng giá & Chính sách', href: '/bang-gia', desc: 'Mức giá dự kiến theo từng vị trí phân khu' },
      { label: 'Vị trí & Kết nối', href: '/vi-tri', desc: 'Cách mặt bằng kết nối ra ĐT741 và VSIP 2' },
      { label: 'Tiến độ xây dựng', href: '/tien-do', desc: 'Đối chiếu mặt bằng với ảnh thực tế công trường' },
    ],
    relatedArticleSlugs: [
      'khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu',
      'vi-tri-khu-do-thi-ara-ket-noi-vsip-2-va-vanh-dai-4',
    ],
    ctaTitle: 'Nhận File Sơ Đồ Mặt Bằng Độ Phân Giải Cao & Giỏ Hàng',
    ctaDescription:
      'Nhắn Zalo 0972.114.877 để nhận bản vẽ mặt bằng chi tiết kích thước từng phân khu và tư vấn chọn hướng nhà phù hợp.',
    ctaTrackingEvent: 'click_masterplan',
  },

  '/nha-pho-ara': {
    path: '/nha-pho-ara',
    kicker: 'Sản Phẩm & Kiến Trúc Đô Thị',
    h1: 'Thiết Kế Nhà Phố ARA Bình Minh 1 Trệt 2 Lầu & Shophouse',
    leadSummary:
      'Sản phẩm chủ lực tại Khu Đô Thị ARA Bình Minh là nhà phố xây sẵn 1 trệt 2 lầu bàn giao hoàn thiện và shophouse thương mại trên các diện tích lô đa dạng từ 60m² – 100m² (căn góc đến 120m²), thiết kế hiện đại tối ưu công năng an cư kết hợp kinh doanh.',
    heroImage: {
      src: '/images/nha-pho-ara-1-tret-2-lau.webp',
      alt: 'Phối cảnh minh họa kiến trúc nhà phố ARA Bình Minh 1 trệt 2 lầu hoàn thiện đồng bộ',
      caption: 'Kiến trúc mặt ngoài đồng bộ, ban công rộng đón ánh sáng và mảng xanh của nhà phố ARA Bình Minh.',
      typeLabel: 'Phối cảnh minh họa',
    },
    sections: [
      {
        id: 'phan-loai-san-pham-ara',
        heading: '1. Các dòng sản phẩm chính tại Khu Đô Thị ARA Bình Minh',
        statusTag: 'Thông tin dự án',
        paragraphs: [
          'Tổng 1.305 sản phẩm tại dự án được cơ cấu hợp lý nhằm phục vụ đa dạng phân khúc khách hàng:',
        ],
        table: {
          caption: 'Cơ cấu dòng sản phẩm tại Khu Đô Thị ARA Bình Minh',
          headers: ['Dòng Sản Phẩm', 'Đặc Điểm Quy Hoạch & Công Năng'],
          rows: [
            ['Nhà phố liền kề 1 trệt 2 lầu', 'Diện tích lô phổ biến 60m² – 100m², bàn giao hoàn thiện đồng bộ, tối ưu công năng cho gia đình 2–3 thế hệ.'],
            ['Shophouse thương mại', 'Bố trí tại các trục đường lớn (NE3 22m, trục đại lộ trung tâm), thiết kế tầng trệt rộng thuận tiện mở cửa hàng, quán cà phê, văn phòng và ở tại các tầng trên.'],
            ['Nhà ở xã hội thấp tầng (310 căn)', 'Phân khu riêng biệt trong tổng thể quy hoạch 19,3 ha, đáp ứng nhu cầu an cư thực cho người lao động đủ điều kiện theo quy định.'],
          ],
        },
      },
      {
        id: 'uu-diem-nha-xay-san-hoan-thien',
        heading: '2. Lợi thế của mô hình nhà phố xây sẵn 1 trệt 2 lầu hoàn thiện',
        statusTag: 'Phân tích chuyên môn',
        paragraphs: [
          'So với mua đất nền tự xây, việc sở hữu nhà phố hoàn thiện đồng bộ 1 trệt 2 lầu mang lại 3 giá trị thiết thực cho người mua:',
        ],
        bullets: [
          'Kiểm soát tốt tổng ngân sách: Hạn chế rủi ro phát sinh chi phí vật liệu, nhân công và thời gian tự giám sát xây dựng.',
          'Mỹ quan khu phố đồng đều: Toàn dãy nhà đồng bộ về chiều cao, kiến trúc và khoảng lùi, tạo diện mạo đô thị hiện đại giúp giữ giá trị tài sản tốt hơn.',
          'Sẵn sàng vào ở hoặc khai thác cho thuê sớm sau khi nhận bàn giao và hoàn thiện nội thất rời.',
        ],
      },
    ],
    relatedPages: [
      { label: 'Bảng giá nhà phố ARA', href: '/bang-gia', desc: 'Giá dự kiến từ 2,5 tỷ & chính sách chiết khấu' },
      { label: 'Mặt bằng tổng thể', href: '/mat-bang', desc: 'Xem vị trí dãy nhà phố và shophouse' },
      { label: 'Tiến độ thực tế', href: '/tien-do', desc: 'Ảnh thực tế các dãy nhà phố đang hoàn thiện' },
      { label: 'Có nên mua ARA?', href: '/bai-viet/co-nen-mua-nha-pho-khu-do-thi-ara-binh-minh', desc: 'Phân tích nhu cầu ở thực & cho thuê' },
    ],
    relatedArticleSlugs: [
      'co-nen-mua-nha-pho-khu-do-thi-ara-binh-minh',
      'bai-toan-dong-tien-so-huu-nha-pho-ara-2-5-ty-lai-suat-7-2',
    ],
    ctaTitle: 'Nhận Bản Vẽ Layout Chi Tiết Nhà Phố 1 Trệt 2 Lầu',
    ctaDescription:
      'Liên hệ Zalo 0972.114.877 để nhận bản vẽ mặt bằng tầng trệt – lầu 1 – lầu 2 và danh mục bàn giao dự kiến từng dòng sản phẩm.',
    ctaTrackingEvent: 'click_zalo',
  },

  '/tien-ich': {
    path: '/tien-ich',
    kicker: 'Hệ Sinh Thái Tiện Ích Sống Xanh',
    h1: 'Hệ Thống Tiện Ích Nội Khu & Ngoại Khu Khu Đô Thị ARA',
    leadSummary:
      'Khu Đô Thị ARA Bình Minh kết hợp tiện ích sinh thái nội khu (công viên trung tâm, đại lộ shophouse, trường mầm non, khu vui chơi trẻ em, sân thể thao ngoài trời, điện âm 100%) với hệ thống chợ Chánh Lưu, trường học, bệnh viện, KCN VSIP 2 và Thành phố Mới chỉ trong 3 – 8 phút.',
    heroImage: {
      src: '/images/tien-ich-khu-do-thi-ara.webp',
      alt: 'Sơ đồ liên kết tiện ích nội khu và ngoại khu bán kính 3 đến 8 phút từ Khu Đô Thị ARA Bình Minh',
      caption: 'Mạng lưới liên kết tiện ích dân sinh, giáo dục, y tế và thương mại quanh Khu Đô Thị ARA.',
      typeLabel: 'Sơ đồ quy hoạch minh họa',
    },
    sections: [
      {
        id: 'tien-ich-noi-khu-hien-huu',
        heading: '1. Hệ thống tiện ích nội khu phục vụ sinh hoạt hằng ngày',
        statusTag: 'Thông tin dự án',
        paragraphs: [
          'Nội khu 19,3 ha của Khu Đô Thị ARA được bố trí các hạng mục thiết thực để cư dân có thể đi bộ thư giãn, rèn luyện thể thao và tiếp cận dịch vụ cơ bản ngay trong khuôn viên dự án:',
        ],
        bullets: [
          'Công viên sinh thái trung tâm: Đã phủ xanh thực tế với lối dạo bộ lát đá, thảm hoa và không gian sinh hoạt cộng đồng.',
          'Đại lộ thương mại Shophouse: Đáp ứng nhu cầu quán cà phê, siêu thị mini, dịch vụ ăn uống và văn phòng ngay trước nhà.',
          'Trường mầm non nội khu & Khu vui chơi trẻ em: Thuận tiện cho các gia đình trẻ có con nhỏ.',
          'Sân thể thao đa năng & thiết bị tập luyện ngoài trời: Khuyến khích lối sống năng động cho cư dân mọi độ tuổi.',
          'Hạ tầng điện âm 100% và chiếu sáng đô thị toàn khu.',
        ],
      },
      {
        id: 'lien-ket-tien-ich-ngoai-khu',
        heading: '2. Tiện ích ngoại khu hiện hữu trong bán kính 3 – 8 phút',
        statusTag: 'Thông tin dự án',
        paragraphs: [
          'Điểm cộng lớn tại Chánh Phú Hòa là cư dân không phải chờ đợi hạ tầng xã hội hình thành mới, vì toàn bộ hệ thống tiện ích dân sinh hiện hữu đã hoạt động ổn định xung quanh dự án:',
        ],
        table: {
          caption: 'Khoảng cách di chuyển tham khảo từ Khu Đô Thị ARA đến tiện ích ngoại khu',
          headers: ['Thời Gian Di Chuyển', 'Hạng Mục Tiện Ích Ngoại Khu'],
          rows: [
            ['~3 phút', 'Chợ Chánh Lưu, siêu thị Bách Hóa Xanh, Điện Máy Xanh, chuỗi cửa hàng dịch vụ.'],
            ['~4 phút', 'UBND phường, hệ thống trường mầm non, tiểu học, THCS và THPT khu vực.'],
            ['~5 phút', 'Khu công nghiệp VSIP 2, VSIP 2 Mở Rộng và kết nối nhanh KCN Mỹ Phước 3.'],
            ['~6 – 7 phút', 'Trạm y tế, bệnh viện đa khoa khu vực và Đại học Quốc tế Miền Đông.'],
            ['~8 phút', 'Trung tâm Thành phố Mới, công viên trung tâm 75ha và Trung tâm Thương mại Thế giới (WTC).'],
          ],
        },
      },
    ],
    relatedPages: [
      { label: 'Vị trí & Kết nối', href: '/vi-tri', desc: 'Chi tiết mạng lưới giao thông quanh dự án' },
      { label: 'Tiến độ thực tế', href: '/tien-do', desc: 'Xem ảnh thực tế công viên trung tâm đã hoàn thiện' },
      { label: 'Tổng quan dự án', href: '/tong-quan', desc: 'Quy hoạch tổng thể 19,3 ha và mật độ xây dựng' },
      { label: 'Bài viết Sống Xanh ARA', href: '/bai-viet/khong-gian-song-xanh-va-he-tien-ich-noi-khu-khu-do-thi-ara', desc: 'Phân tích chi tiết không gian sinh thái nội khu' },
    ],
    relatedArticleSlugs: [
      'khong-gian-song-xanh-va-he-tien-ich-noi-khu-khu-do-thi-ara',
      'vi-tri-khu-do-thi-ara-ket-noi-vsip-2-va-vanh-dai-4',
    ],
    ctaTitle: 'Trải Nghiệm Thực Tế Công Viên & Tiện Ích Khu Đô Thị ARA',
    ctaDescription:
      'Đăng ký tham quan miễn phí qua Hotline/Zalo 0972.114.877 để trực tiếp cảm nhận không gian công viên và hệ thống tiện ích xung quanh.',
    ctaTrackingEvent: 'click_site_tour',
  },

  '/tien-do': {
    path: '/tien-do',
    kicker: 'Tiến Độ Công Trường Thực Tế',
    h1: 'Tiến Độ Xây Dựng Thực Tế Khu Đô Thị ARA Bình Minh',
    leadSummary:
      'Ghi nhận thực địa tháng 11/2026 tại Khu Đô Thị ARA Bình Minh: hạ tầng đường nội khu trải nhựa 12m – 22m, hệ thống điện âm, vỉa hè lát đá và công viên trung tâm đã hiện hữu. Các dãy nhà phố 1 trệt 2 lầu đang tiếp tục được thi công hoàn thiện, dự kiến bàn giao theo phân khu từ Quý IV/2026 – 2027.',
    embedWidget: 'progress-gallery',
    sections: [
      {
        id: 'moc-tien-do-ghi-nhan',
        heading: '1. Tổng hợp hiện trạng công trường theo từng hạng mục (cập nhật 11/2026)',
        statusTag: 'Thông tin dự án',
        paragraphs: [
          'Mọi hình ảnh trong mục tiến độ đều là ảnh ghi nhận trực tiếp tại công trường Khu Đô Thị ARA Bình Minh (khác biệt hoàn toàn với ảnh phối cảnh minh họa), giúp khách hàng ở xa vẫn theo dõi được diện mạo thực tế của dự án:',
        ],
        table: {
          caption: 'Hiện trạng thi công các hạng mục chính tại Khu Đô Thị ARA Bình Minh',
          headers: ['Hạng Mục Thi Công', 'Trạng Thái Ghi Nhận Thực Tế (11/2026)'],
          rows: [
            ['Đường giao thông nội khu (12m – 22m)', 'Đã trải nhựa hoàn thiện, bó vỉa và thông xe kết nối khu dân cư hiện hữu.'],
            ['Hạ tầng điện âm & nước máy', 'Đã thi công ngầm hóa đồng bộ và lắp đặt hệ thống chiếu sáng tuyến phố.'],
            ['Công viên sinh thái trung tâm', 'Đã phủ xanh thảm cỏ, trồng cây, lát đá lối dạo bộ và hoàn thiện tiểu cảnh.'],
            ['Dãy nhà phố 1 trệt 2 lầu', 'Nhiều dãy nhà đã xây dựng và hoàn thiện mặt ngoài; các phân khu tiếp theo đang tiếp tục thi công.'],
            ['Lịch bàn giao dự kiến', 'Theo phân khu từ Quý IV/2026 – 2027 (căn cứ tiến độ ghi nhận trong HĐMB).'],
          ],
        },
      },
      {
        id: 'co-che-cap-nhat-tien-do',
        heading: '2. Cơ chế cập nhật ảnh thực tế định kỳ',
        statusTag: 'Phân tích chuyên môn',
        paragraphs: [
          'Chúng tôi cập nhật hình ảnh thực địa theo từng mốc thời gian khảo sát và ghi chú rõ tháng/năm chụp ảnh. Nếu bạn muốn nhận video quay trực tiếp hôm nay tại đúng block hoặc tuyến đường đang quan tâm, hãy nhắn Zalo 0972.114.877 để chuyên viên quay gửi trực tiếp tại công trường.',
        ],
      },
    ],
    relatedPages: [
      { label: 'Pháp lý dự án', href: '/phap-ly', desc: 'Thông tin hồ sơ pháp lý và sổ hồng lâu dài' },
      { label: 'Mặt bằng tổng thể', href: '/mat-bang', desc: 'Đối chiếu vị trí từng dãy nhà đang xây dựng' },
      { label: 'Bảng giá & Chính sách', href: '/bang-gia', desc: 'Cập nhật lịch thanh toán 20 đợt theo tiến độ' },
      { label: 'Liên hệ tham quan', href: '/lien-he', desc: 'Đăng ký xe đưa đón xem công trường thực tế' },
    ],
    relatedArticleSlugs: [
      'cap-nhat-tien-do-xay-dung-va-phap-ly-so-hong-khu-do-thi-ara',
      'khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu',
    ],
    ctaTitle: 'Đăng Ký Tham Quan Công Trường Thực Tế Miễn Phí',
    ctaDescription:
      'Gọi 0972.114.877 hoặc nhắn Zalo để đặt lịch đi xem trực tiếp hạ tầng, nhà thực tế và nhận video công trường mới nhất.',
    ctaTrackingEvent: 'click_site_tour',
  },
};

export const TOPIC_HUB_LINKS: RelatedLink[] = [
  { label: 'Tổng quan dự án', href: '/tong-quan', desc: 'Quy mô 19,3 ha · 1.305 sản phẩm' },
  { label: 'Vị trí & Kết nối', href: '/vi-tri', desc: 'Chánh Phú Hòa · ĐT741 · VSIP 2' },
  { label: 'Bảng giá & Thanh toán', href: '/bang-gia', desc: 'Từ 2,5 tỷ · Vay Vietbank 7,2%' },
  { label: 'Pháp lý dự án', href: '/phap-ly', desc: 'Khu nhà ở Bình Minh · Sổ hồng' },
  { label: 'Chủ đầu tư', href: '/chu-dau-tu', desc: 'Địa Ốc Bình Minh & Đối tác' },
  { label: 'Mặt bằng tổng thể', href: '/mat-bang', desc: 'Sơ đồ phân lô 19,3 ha chi tiết' },
  { label: 'Nhà phố ARA', href: '/nha-pho-ara', desc: 'Thiết kế 1 trệt 2 lầu & Shophouse' },
  { label: 'Tiện ích dự án', href: '/tien-ich', desc: 'Công viên xanh & Liên kết 3–8 phút' },
  { label: 'Tiến độ xây dựng', href: '/tien-do', desc: 'Ảnh thực tế hạ tầng điện âm' },
  { label: 'Tin tức & Phân tích', href: '/tin-tuc', desc: 'Cẩm nang đầu tư ARA Bình Minh' },
];
