/**
 * Hệ thống dữ liệu bài viết SEO tập trung (Centralized Content Hub)
 * - Giữ nguyên toàn bộ 4 slug bài viết cũ để không gãy URL đã lập chỉ mục.
 * - Mở rộng thêm bài viết chuyên sâu đã kiểm chứng từ dữ liệu dự án.
 * - Lưu kế hoạch 20 chủ đề Content SEO (phân tách rõ bài đã xuất bản vs bản nháp cần bổ sung dữ liệu).
 */

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  highlightBox?: {
    title: string;
    content: string;
  };
}

export interface ArticleAuthor {
  name: string;
  role: string;
  agency: string;
  avatar: string;
}

export interface ProjectArticle {
  id: string;
  slug: string;
  status: 'published' | 'draft';
  tag: string;
  categoryName: string;
  date: string;
  isoDate: string;
  updatedDate: string;
  isoUpdatedDate: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  imageType: 'render' | 'actual';
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  author: ArticleAuthor;
  relatedHubPath: string;
  relatedHubLabel: string;
  sources: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
}

export interface ContentPlanTopic {
  order: number;
  topic: string;
  targetKeyword: string;
  status: 'published' | 'draft';
  linkedPath?: string;
  requiredDataNote?: string;
}

const DEFAULT_AUTHOR: ArticleAuthor = {
  name: 'Phạm Văn Dũng',
  role: 'Phó Phòng Kinh Doanh – Tư vấn dự án Khu Đô Thị ARA Bình Minh',
  agency: 'Địa ốc Á Châu',
  avatar: '/images/chuyen-gia-tu-van-ara-pham-van-dung.webp',
};

export const ARA_ARTICLES: ProjectArticle[] = [
  {
    id: 'ara-quy-hoach-19-3ha',
    slug: 'khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu',
    status: 'published',
    tag: '#ARA',
    categoryName: 'Quy Hoạch & Tổng Quan',
    date: '25/11/2026',
    isoDate: '2026-11-25',
    updatedDate: '30/11/2026',
    isoUpdatedDate: '2026-11-30',
    readTime: '5 phút đọc',
    title: 'Khu Đô Thị ARA Bình Minh 19,3ha: Dấu Ấn Quy Hoạch Xanh & 1.305 Sản Phẩm',
    excerpt:
      'Khám phá quy hoạch bài bản 19,3ha với 1.305 căn nhà phố, shophouse hoàn thiện cùng hệ sinh thái tiện ích hiện đại tại Khu đô thị ARA Bình Minh.',
    image: '/images/phoi-canh-ara-binh-minh.webp',
    imageAlt: 'Phối cảnh minh họa đại lộ thương mại và dãy nhà phố 1 trệt 2 lầu tại Khu đô thị ARA Bình Minh',
    imageCaption: 'Phối cảnh minh họa: Đại lộ thương mại với dãy nhà phố 1 trệt 2 lầu thiết kế hiện đại tại Khu đô thị ARA.',
    imageType: 'render',
    seoTitle: 'Khu Đô Thị ARA Bình Minh 19,3ha – Tổng Quan Quy Hoạch 1.305 Sản Phẩm',
    seoDescription:
      'Tìm hiểu chi tiết quy mô 19,3ha, 1.305 sản phẩm nhà phố 1 trệt 2 lầu hoàn thiện, hạ tầng điện âm và pháp lý tại Khu đô thị ARA Bình Minh, Chánh Phú Hòa.',
    keywords: [
      'Khu đô thị ARA',
      'Khu đô thị ARA Bình Minh',
      'Quy hoạch Khu đô thị ARA 19,3ha',
      'Nhà phố 1 trệt 2 lầu ARA',
      'Shophouse Khu đô thị ARA',
    ],
    author: DEFAULT_AUTHOR,
    relatedHubPath: '/tong-quan',
    relatedHubLabel: 'Xem trang Tổng Quan Khu Đô Thị ARA Bình Minh',
    sources: [
      'Tài liệu giới thiệu dự án Khu nhà ở Bình Minh (tên thương mại: Khu Đô Thị ARA).',
      'Ghi nhận khảo sát thực tế hiện trạng hạ tầng tại Chánh Phú Hòa tháng 11/2026.',
    ],
    keyTakeaways: [
      'Tổng quy mô quy hoạch 193.319,7 m² (19,3 ha) với 1.305 sản phẩm nhà phố, shophouse thương mại và 310 căn nhà ở xã hội thấp tầng.',
      'Mật độ xây dựng 48% – 59,5%, ưu tiên quỹ đất cho công viên sinh thái và đường nội khu trải nhựa rộng 12m – 22m.',
      'Thiết kế nhà phố 1 trệt 2 lầu bàn giao hoàn thiện, giá dự kiến từ 2,5 tỷ đồng/căn.',
    ],
    sections: [
      {
        id: 'tong-quan-quy-mo-19-3ha',
        heading: '1. Tổng quan quy mô 19,3ha và định hướng phát triển đô thị kiểu mẫu',
        paragraphs: [
          'Khu đô thị ARA (tên pháp lý: Khu nhà ở Bình Minh) được quy hoạch bài bản trên quỹ đất rộng 193.319,7 m² (tương đương 19,3 ha), cung ứng ra thị trường 1.305 sản phẩm đa dạng gồm nhà phố liền kề hoàn thiện, shophouse mặt tiền thương mại và phân khu 310 căn nhà ở xã hội thấp tầng.',
          'Khác biệt với những dự án phân lô truyền thống, Khu đô thị ARA theo đuổi mô hình đô thị sinh thái hiện đại, nơi hạ tầng kỹ thuật được đầu tư đồng bộ ngay từ đầu: 100% hệ thống điện âm, nước máy tiêu chuẩn đô thị, đường trải nhựa lộ giới 12m – 22m kết hợp vỉa hè lát đá rợp bóng cây xanh.',
        ],
        bullets: [
          'Quy mô tổng thể: 19,3 ha quy hoạch bàn cờ thông thoáng, tối ưu luồng giao thông nội khu.',
          'Cơ cấu sản phẩm: 1.305 căn diện tích lô linh hoạt từ 60m² – 100m² (và các căn góc lên đến 120m²).',
          'Kiến trúc đồng bộ: Nhà phố 1 trệt 2 lầu thiết kế hiện đại, ban công rộng đón gió và ánh sáng tự nhiên.',
        ],
      },
      {
        id: 'loi-the-vi-tri-chanh-phu-hoa',
        heading: '2. Lợi thế vị trí giao thoa các trục giao thông huyết mạch tại Chánh Phú Hòa',
        paragraphs: [
          'Một trong những giá trị cốt lõi tạo nên sức hút cho Khu đô thị ARA Bình Minh chính là khả năng kết nối liên vùng. Dự án nằm gần giao điểm các tuyến giao thông chiến lược gồm ĐT741, trục đường NE3 (22m), tuyến Vành Đai 4 kết nối TP.HCM – Bình Dương – Đồng Nai – Long An và tuyến đường song hành.',
          'Nhờ tọa lạc giữa khu dân cư hiện hữu sầm uất tại Chánh Phú Hòa, cư dân ARA chỉ mất từ 3 đến 8 phút để tiếp cận hệ thống chợ Chánh Lưu, trường học các cấp, UBND phường, cụm khu công nghiệp VSIP 2, VSIP 2 Mở Rộng, KCN Mỹ Phước 3 cũng như Trung tâm Thành phố Mới và Trung tâm Thương mại Thế giới (WTC).',
        ],
        highlightBox: {
          title: 'Tâm điểm đón nhu cầu ở thực từ cụm khu công nghiệp lớn',
          content:
            'Bao quanh Khu đô thị ARA là các khu công nghiệp lớn như VSIP 2, VSIP 2 Mở Rộng và Mỹ Phước 3 — nơi tập trung đông đảo kỹ sư, chuyên gia và quản lý, tạo nguồn cầu ở thực và thuê nhà ổn định.',
        },
      },
      {
        id: 'gia-tri-an-cu-va-thuong-mai',
        heading: '3. Giá trị kép: Vừa an cư bền vững, vừa khai thác thương mại cho thuê',
        paragraphs: [
          'Với mức giá dự kiến chỉ từ 2,5 tỷ đồng cho một căn nhà phố 1 trệt 2 lầu bàn giao hoàn thiện, Khu đô thị ARA Bình Minh mở ra cơ hội phù hợp để các gia đình trẻ sở hữu bất động sản liền thổ trong một khu đô thị được quy hoạch đồng bộ.',
          'Đối với khách hàng tìm kiếm tài sản tích lũy trung và dài hạn, tiến độ hoàn thiện hạ tầng vùng cùng mật độ dân cư thực tại Chánh Phú Hòa là nền tảng đáng cân nhắc khi đánh giá thanh khoản và khả năng khai thác cho thuê.',
        ],
      },
    ],
  },
  {
    id: 'ara-khong-gian-song-xanh',
    slug: 'khong-gian-song-xanh-va-he-tien-ich-noi-khu-khu-do-thi-ara',
    status: 'published',
    tag: '#SỐNG XANH',
    categoryName: 'Tiện Ích & Cảnh Quan',
    date: '20/11/2026',
    isoDate: '2026-11-20',
    updatedDate: '30/11/2026',
    isoUpdatedDate: '2026-11-30',
    readTime: '4 phút đọc',
    title: 'Chuẩn Sống Sinh Thái Tại Khu Đô Thị ARA: Công Viên Trung Tâm & Tiện Ích Đa Tầng',
    excerpt:
      'Mật độ xây dựng tối ưu kết hợp công viên cảnh quan, khu thể thao ngoài trời và hạ tầng điện âm mang lại không gian sống trong lành tại ARA Bình Minh.',
    image: '/images/tien-do-xay-dung-ara-5.webp',
    imageAlt: 'Ảnh thực tế công viên sinh thái trung tâm với thảm hoa và lối dạo bộ tại Khu đô thị ARA Bình Minh',
    imageCaption: 'Ảnh thực tế: Công viên trung tâm với đường dạo bộ, vườn hoa và cây xanh đã hiện hữu tại dự án.',
    imageType: 'actual',
    seoTitle: 'Tiện Ích & Không Gian Sống Xanh Tại Khu Đô Thị ARA Bình Minh Có Gì Nổi Bật?',
    seoDescription:
      'Khám phá công viên trung tâm, đường dạo bộ xanh mát, khu thể thao ngoài trời và chuỗi tiện ích ngoại khu bán kính 3–8 phút quanh Khu đô thị ARA Bình Minh.',
    keywords: [
      'Tiện ích Khu đô thị ARA',
      'Công viên Khu đô thị ARA',
      'Đô thị sinh thái ARA Bình Minh',
      'Tiện ích Chánh Phú Hòa',
      'Sống xanh Khu đô thị ARA',
    ],
    author: DEFAULT_AUTHOR,
    relatedHubPath: '/tien-ich',
    relatedHubLabel: 'Khám phá trọn bộ Tiện Ích Khu Đô Thị ARA',
    sources: [
      'Ảnh khảo sát thực tế công viên trung tâm và hạ tầng Khu Đô Thị ARA tháng 11/2026.',
      'Thông tin khoảng cách di chuyển thực tế quanh khu vực Chánh Phú Hòa – VSIP 2.',
    ],
    keyTakeaways: [
      'Công viên trung tâm đã hiện hữu với tiểu cảnh đa tầng, đường dạo bộ uốn lượn và không gian sinh hoạt cộng đồng.',
      'Toàn khu sử dụng hệ thống điện âm 100%, giúp cảnh quan tuyến phố gọn gàng và an toàn cho cư dân.',
      'Kết nối chuỗi tiện ích chợ, trường học, bệnh viện, KCN VSIP 2 và Thành phố Mới trong bán kính 3 – 8 phút.',
    ],
    sections: [
      {
        id: 'cong-vien-trung-tam-hien-huu',
        heading: '1. Công viên trung tâm hiện hữu – Lá phổi xanh giữa lòng khu đô thị',
        paragraphs: [
          'Tại Khu đô thị ARA Bình Minh, trải nghiệm sống của cư dân được đặt làm trọng tâm trong quy hoạch. Thay vì xây dựng dày đặc, dự án dành tỷ lệ quỹ đất đáng kể cho công viên trung tâm, vỉa hè cây xanh và các khoảng thở cảnh quan xen kẽ giữa các dãy nhà phố.',
          'Công viên trung tâm nổi bật với lối đi dạo lát đá uốn lượn quanh đài tiểu cảnh, thảm hoa nhiều tầng, không gian nghỉ chân thư giãn cùng khu vận động thể chất phục vụ đa dạng lứa tuổi từ người cao tuổi đến trẻ nhỏ.',
        ],
        bullets: [
          'Đường dạo bộ và tập thể dục buổi sáng giữa hàng cây xanh mát.',
          'Khu vui chơi trẻ em và sân thể thao đa năng nội khu.',
          'Không gian sinh hoạt cộng đồng văn minh, gắn kết các gia đình trẻ.',
        ],
      },
      {
        id: 'tien-ich-ngoai-khu-3-8-phut',
        heading: '2. Chuỗi tiện ích ngoại khu đủ đầy chỉ trong 3 – 8 phút di chuyển',
        paragraphs: [
          'Sinh sống tại Khu đô thị ARA giúp cư dân dễ dàng đáp ứng mọi nhu cầu mua sắm, học tập, chăm sóc y tế và làm việc hằng ngày mà vẫn giữ được sự yên tĩnh của khu dân cư quy hoạch bài bản.',
        ],
        bullets: [
          '3 phút: Đến chợ Chánh Lưu, siêu thị Bách Hóa Xanh, cửa hàng tiện lợi và dịch vụ dân sinh.',
          '4 phút: Kết nối UBND phường, trường mầm non, tiểu học, THCS và THPT trong khu vực.',
          '5 – 7 phút: Liền kề KCN VSIP 2, VSIP 2 Mở Rộng, KCN Mỹ Phước 3 và Đại học Quốc tế Miền Đông.',
          '8 phút: Tiếp cận Trung tâm Thành phố Mới, công viên trung tâm 75ha và TTTM Thế giới WTC.',
        ],
      },
      {
        id: 'ha-tang-dien-am-100-phan-tram',
        heading: '3. Hạ tầng điện âm 100% nâng tầm mỹ quan và an toàn đô thị',
        paragraphs: [
          'Toàn bộ hệ thống lưới điện, cáp viễn thông và cấp thoát nước tại Khu đô thị ARA được ngầm hóa hiện đại. Kết hợp cùng hệ thống chiếu sáng đô thị và lòng đường trải nhựa rộng 12m – 22m, từng tuyến phố luôn thông thoáng và thẩm mỹ.',
        ],
        highlightBox: {
          title: 'Môi trường sống an toàn cho gia đình có trẻ nhỏ',
          content:
            'Quy hoạch điện âm, vỉa hè rộng rãi và hệ thống giao thông bàn cờ thông thoáng là những điểm cộng thiết thực đối với các gia đình chọn an cư lâu dài tại khu vực gần khu công nghiệp.',
        },
      },
    ],
  },
  {
    id: 'ara-bai-toan-dong-tien-2-5-ty',
    slug: 'bai-toan-dong-tien-so-huu-nha-pho-ara-2-5-ty-lai-suat-7-2',
    status: 'published',
    tag: '#THỊ TRƯỜNG',
    categoryName: 'Tài Chính & Đầu Tư',
    date: '14/11/2026',
    isoDate: '2026-11-14',
    updatedDate: '30/11/2026',
    isoUpdatedDate: '2026-11-30',
    readTime: '6 phút đọc',
    title: 'Bài Toán Tài Chính Sở Hữu Nhà Phố ARA 2,5 Tỷ Với Gói Lãi Suất 7,2%/Năm',
    excerpt:
      'Phân tích phương án vay Vietbank 70%, cố định lãi suất 7,2%/năm trong 24 tháng, ân hạn gốc 36 tháng và chính sách thuê lại 12 triệu/tháng.',
    image: '/images/tien-do-xay-dung-ara-1.webp',
    imageAlt: 'Ảnh thực tế dãy nhà phố 1 trệt 2 lầu đang hoàn thiện tại Khu đô thị ARA Bình Minh',
    imageCaption: 'Ảnh thực tế: Nhà phố 1 trệt 2 lầu tại Khu đô thị ARA Bình Minh với mức giá dự kiến từ 2,5 tỷ đồng.',
    imageType: 'actual',
    seoTitle: 'Bảng Giá & Bài Toán Dòng Tiền Nhà Phố Khu Đô Thị ARA Bình Minh 2,5 Tỷ',
    seoDescription:
      'Phân tích chi tiết phương án vay Vietbank 70%, lãi suất cố định 7,2%/năm trong 24 tháng, ân hạn gốc 36 tháng, chiết khấu đến 7,5% tại Khu đô thị ARA.',
    keywords: [
      'Giá bán Khu đô thị ARA',
      'Bảng giá ARA Bình Minh',
      'Chính sách thanh toán ARA',
      'Mua nhà phố 2,5 tỷ lãi suất 7,2%',
      'Vay Vietbank Khu đô thị ARA',
    ],
    author: DEFAULT_AUTHOR,
    relatedHubPath: '/bang-gia',
    relatedHubLabel: 'Xem chi tiết Bảng Giá & 4 Phương Án Thanh Toán ARA',
    sources: [
      'Tài liệu giới thiệu chính sách bán hàng dự kiến Khu Đô Thị ARA (áp dụng theo từng đợt mở bán).',
      'Lưu ý: Mọi ví dụ tính toán dòng tiền mang tính minh họa tham khảo; điều khoản thực tế căn cứ Hợp đồng mua bán và hợp đồng tín dụng ngân hàng.',
    ],
    keyTakeaways: [
      'Căn nhà phố 1 trệt 2 lầu hoàn thiện có mức giá dự kiến tham chiếu từ 2,5 tỷ đồng — vốn tự có ban đầu khoảng 20% – 30%.',
      'Ngân hàng đối tác Vietbank hỗ trợ vay đến 70%, cố định lãi suất 7,2%/năm trong 24 tháng đầu và ân hạn nợ gốc 36 tháng.',
      '50 căn đầu tiên được giới thiệu chính sách thuê lại 12 triệu/tháng trong 24 tháng; thanh toán nhanh 70% nhận tổng chiết khấu 7,5%.',
    ],
    sections: [
      {
        id: 'von-ban-dau-va-don-bay-vietbank',
        heading: '1. Vốn ban đầu linh hoạt với đòn bẩy ngân hàng Vietbank lên đến 70%',
        paragraphs: [
          'Trong bối cảnh giá nhà liền thổ tại nhiều khu vực giáp ranh TP.HCM ngày càng tăng cao, sản phẩm nhà phố 1 trệt 2 lầu bàn giao hoàn thiện ở mức giá dự kiến từ 2,5 tỷ đồng tại Khu đô thị ARA Bình Minh giúp mở rộng khả năng tiếp cận cho cả người mua ở thực lẫn nhà đầu tư.',
          'Với sự đồng hành của ngân hàng đối tác Vietbank, khách hàng có thể tiếp cận khoản vay lên đến 70% giá trị hợp đồng (minh họa 1,75 tỷ đồng trên căn giá 2,5 tỷ đồng). Kết hợp phương án thanh toán theo tiến độ và ưu đãi chiết khấu, áp lực vốn ban đầu được giãn nhẹ đáng kể.',
        ],
        bullets: [
          'Giá trị minh họa: 2,5 tỷ đồng / căn nhà phố 1 trệt 2 lầu hoàn thiện (giá dự kiến).',
          'Mức vay hỗ trợ: Tối đa 70% giá trị hợp đồng qua ngân hàng đối tác Vietbank.',
          'Phương án vay ngân hàng vẫn đi kèm tổng chiết khấu 4,5% (3% chiết khấu thanh toán + 1,5% ưu đãi mở bán).',
        ],
      },
      {
        id: 'lai-suat-7-2-va-an-han-goc-36-thang',
        heading: '2. Phân tích lãi suất 7,2%/năm, ân hạn gốc 36 tháng & chính sách thuê lại',
        paragraphs: [
          'Điểm nổi bật trong cấu trúc tài chính giới thiệu cho 50 căn đầu tiên là sự kết hợp giữa lãi suất cố định 7,2%/năm trong 24 tháng đầu, ân hạn nợ gốc trong 36 tháng và chính sách thuê lại 12 triệu đồng/tháng suốt 24 tháng (tính từ khi nhận nhà và hoàn thiện nội thất).',
          'Theo phép tính minh họa cho căn 2,5 tỷ đồng vay 70% (1,75 tỷ đồng × 7,2%/năm), chi phí tiền lãi mỗi tháng khoảng 10,5 triệu đồng (nợ gốc được ân hạn 0 đồng trong 3 năm đầu). So với dòng tiền thuê lại 12 triệu đồng/tháng, người mua có khoảng đệm +1,5 triệu đồng/tháng trong 24 tháng đầu trước khi bước sang giai đoạn trả gốc đều từ tháng thứ 37.',
        ],
        highlightBox: {
          title: 'Lưu ý quan trọng khi lập kế hoạch tài chính vay mua nhà',
          content:
            'Khách hàng nên dự trù sẵn kế hoạch dòng tiền sau tháng 24 (khi lãi suất chuyển sang thả nổi theo biểu ngân hàng) và sau tháng 36 (khi hết thời gian ân hạn nợ gốc) để đảm bảo an toàn tài chính dài hạn.',
        },
      },
      {
        id: 'so-sanh-4-phuong-an-thanh-toan',
        heading: '3. Lựa chọn tối ưu giữa 4 phương án thanh toán chiết khấu đến 7,5%',
        paragraphs: [
          'Bên cạnh gói vay ngân hàng, khách hàng có sẵn nguồn tiền nhàn rỗi có thể chọn Thanh toán nhanh 70% trong 10 ngày để nhận tổng chiết khấu cao nhất là 7,5% (6% chiết khấu thanh toán + 1,5% ưu đãi mở bán), hoặc Thanh toán nhanh 50% nhận tổng chiết khấu 3,5%.',
          'Nếu ưu tiên giãn dòng tiền không vay ngân hàng, phương án Thanh toán chuẩn chia làm 20 đợt theo tiến độ xây dựng vẫn được hưởng 1,5% ưu đãi mở bán. Ngoài ra, 200 căn ký HĐMB đầu tiên có cơ hội tham gia chương trình tri ân bốc thăm "Mua Được Nhà – Đón Lộc ARA" (100 giải thưởng, gồm ô tô VinFast VF7 và VF3).',
        ],
      },
    ],
  },
  {
    id: 'ara-tien-do-phap-ly-so-hong',
    slug: 'cap-nhat-tien-do-xay-dung-va-phap-ly-so-hong-khu-do-thi-ara',
    status: 'published',
    tag: '#TIẾN ĐỘ',
    categoryName: 'Tiến Độ & Pháp Lý',
    date: '08/11/2026',
    isoDate: '2026-11-08',
    updatedDate: '30/11/2026',
    isoUpdatedDate: '2026-11-30',
    readTime: '4 phút đọc',
    title: 'Cập Nhật Tiến Độ Thi Công Thực Tế & Pháp Lý Sổ Hồng Tại ARA Bình Minh',
    excerpt:
      'Hạ tầng điện âm, đường nhựa 12m–22m đã hiện hữu cùng tiến độ thi công thực tế các dãy nhà phố 1 trệt 2 lầu và thông tin pháp lý tại Khu đô thị ARA.',
    image: '/images/tien-do-xay-dung-ara-6.webp',
    imageAlt: 'Ảnh thực tế tiến độ xây dựng công trường nhà phố và hạ tầng Khu đô thị ARA Bình Minh',
    imageCaption: 'Ảnh thực tế (11/2026): Toàn cảnh công trường Khu đô thị ARA với hạ tầng đường nhựa và khu dân cư hiện hữu bao quanh.',
    imageType: 'actual',
    seoTitle: 'Tiến Độ Xây Dựng Thực Tế & Pháp Lý Khu Đô Thị ARA Bình Minh Mới Nhất',
    seoDescription:
      'Cập nhật ảnh công trường thực tế, hạ tầng điện âm nước máy, tiến độ xây dựng nhà phố 1 trệt 2 lầu và thông tin pháp lý sổ hồng tại Khu đô thị ARA Bình Minh.',
    keywords: [
      'Tiến độ Khu đô thị ARA',
      'Pháp lý Khu đô thị ARA',
      'Sổ hồng Khu đô thị ARA',
      'Hình ảnh thực tế Khu đô thị ARA',
      'Khu nhà ở Bình Minh',
    ],
    author: DEFAULT_AUTHOR,
    relatedHubPath: '/tien-do',
    relatedHubLabel: 'Xem bộ ảnh Tiến Độ Xây Dựng Thực Tế ARA',
    sources: [
      'Hình ảnh khảo sát thực địa tại công trường Khu Đô Thị ARA tháng 11/2026.',
      'Thông tin pháp lý tổng hợp từ tài liệu dự án Khu nhà ở Bình Minh (khuyến nghị kiểm tra trực tiếp văn bản gốc khi tham quan).',
    ],
    keyTakeaways: [
      'Hạ tầng kỹ thuật gồm đường trải nhựa 12m – 22m, vỉa hè lát đá, cây xanh, điện âm và đèn chiếu sáng đã hiện hữu tại thực địa.',
      'Các dãy nhà phố 1 trệt 2 lầu đang được triển khai thi công thực tế, dự kiến bàn giao theo phân khu từ Quý IV/2026 – 2027.',
      'Dự án có tên pháp lý Khu nhà ở Bình Minh, định hướng cấp sổ hồng riêng từng căn sở hữu lâu dài.',
    ],
    sections: [
      {
        id: 'ha-tang-ky-thuat-hien-huu',
        heading: '1. Hạ tầng kỹ thuật và cảnh quan đã hiện hữu tại thực địa',
        paragraphs: [
          'Khi trực tiếp tham quan Khu đô thị ARA Bình Minh tại Chánh Phú Hòa, khách hàng có thể kiểm chứng ngay diện mạo hạ tầng đã hình thành rõ nét. Hệ thống đường nội khu lộ giới 12m – 22m đã được trải nhựa phẳng đẹp, bó vỉa chỉnh chu và kết nối ra các trục giao thông xung quanh.',
          'Hệ thống điện âm, ống cấp thoát nước đô thị, trụ đèn chiếu sáng và công viên cây xanh trung tâm đều đã thi công đồng bộ, giúp khách hàng dễ hình dung môi trường sống thực tế trước khi quyết định giao dịch.',
        ],
        bullets: [
          'Các tuyến đường nội khu đã thảm nhựa và kết nối thông suốt với khu dân cư xung quanh.',
          'Công viên trung tâm đã phủ xanh với lối dạo bộ và tiểu cảnh hoàn thiện.',
          'Một số dãy nhà phố đầu tiên đã thành hình mặt ngoài sắc nét.',
        ],
      },
      {
        id: 'nhip-do-thi-cong-nha-pho',
        heading: '2. Nhịp độ thi công các dãy nhà phố 1 trệt 2 lầu',
        paragraphs: [
          'Ghi nhận tại công trường cho thấy đội ngũ kỹ sư, công nhân và thiết bị thi công đang triển khai xây dựng liên tục trên các phân khu nhà phố 1 trệt 2 lầu. Từng hạng mục kết cấu móng, khung sàn và hoàn thiện mặt tiền được triển khai theo quy chuẩn kiến trúc chung của dự án.',
          'Tiến độ bàn giao dự kiến được chia theo từng phân khu từ Quý IV/2026 sang năm 2027. Khách hàng quan tâm từng mã căn cụ thể nên kiểm tra lịch bàn giao chi tiết ghi nhận trong Hợp đồng mua bán.',
        ],
      },
      {
        id: 'kiem-tra-phap-ly-truoc-khi-mua',
        heading: '3. Những hạng mục pháp lý khách hàng nên kiểm tra trực tiếp',
        paragraphs: [
          'Khu đô thị ARA có tên pháp lý là Khu nhà ở Bình Minh, do Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh làm chủ đầu tư. Để hoàn toàn yên tâm trước khi đặt cọc hoặc ký hợp đồng, khách hàng nên trực tiếp xem bản sao công chứng các văn bản: quyết định phê duyệt quy hoạch 1/500, giấy phép xây dựng, tiến độ cấp sổ hồng riêng và mẫu hợp đồng mua bán.',
          'Chuyên viên tư vấn Phạm Văn Dũng hỗ trợ đặt lịch tham quan thực địa công trường và đối chiếu tài liệu pháp lý minh bạch mỗi ngày qua Hotline/Zalo 0972.114.877.',
        ],
        highlightBox: {
          title: 'Hỗ trợ khảo sát thực địa minh bạch',
          content:
            'Trực tiếp đi xem hạ tầng, vị trí lô đất, tiến độ xây dựng và đối chiếu bộ hồ sơ pháp lý là bước quan trọng nhất giúp khách hàng đưa ra quyết định an toàn.',
        },
      },
    ],
  },
  {
    id: 'ara-phan-tich-vi-tri-vsip-2-vanh-dai-4',
    slug: 'vi-tri-khu-do-thi-ara-ket-noi-vsip-2-va-vanh-dai-4',
    status: 'published',
    tag: '#VỊ TRÍ',
    categoryName: 'Vị Trí & Hạ Tầng',
    date: '28/11/2026',
    isoDate: '2026-11-28',
    updatedDate: '30/11/2026',
    isoUpdatedDate: '2026-11-30',
    readTime: '5 phút đọc',
    title: 'Phân Tích Vị Trí Khu Đô Thị ARA Bình Minh: Kết Nối VSIP 2 & Vành Đai 4',
    excerpt:
      'Đánh giá khách quan vị trí Khu Đô Thị ARA tại Chánh Phú Hòa: lợi thế trục ĐT741 – NE3, khoảng cách đến KCN VSIP 2, Mỹ Phước 3 và tác động của Vành Đai 4.',
    image: '/images/vi-tri-ara-binh-minh.webp',
    imageAlt: 'Bản đồ minh họa vị trí Khu Đô Thị ARA Bình Minh tại Chánh Phú Hòa kết nối VSIP 2 và Vành Đai 4',
    imageCaption: 'Sơ đồ minh họa: Kết nối giao thông từ Khu Đô Thị ARA Bình Minh đến ĐT741, VSIP 2 và Vành Đai 4.',
    imageType: 'render',
    seoTitle: 'Vị Trí Khu Đô Thị ARA Bình Minh Ở Đâu? Phân Tích Kết Nối VSIP 2 & Vành Đai 4',
    seoDescription:
      'Phân tích chi tiết vị trí Khu Đô Thị ARA Bình Minh tại Chánh Phú Hòa, mặt tiền trục ĐT741 – đường NE3 (22m), kết nối KCN VSIP 2, Thành phố Mới và Vành Đai 4.',
    keywords: [
      'Vị trí khu đô thị ARA',
      'Khu đô thị ARA Chánh Phú Hòa',
      'Nhà phố gần VSIP 2',
      'Nhà phố Chánh Phú Hòa',
      'Vành Đai 4 khu đô thị ARA',
    ],
    author: DEFAULT_AUTHOR,
    relatedHubPath: '/vi-tri',
    relatedHubLabel: 'Xem phân tích đầy đủ tại trang Vị Trí Khu Đô Thị ARA',
    sources: [
      'Bản đồ quy hoạch kết nối giao thông và sơ đồ mặt bằng Khu Đô Thị ARA Bình Minh.',
      'Khảo sát thời gian di chuyển thực tế quanh khu vực Chánh Phú Hòa – ĐT741 – VSIP 2.',
    ],
    keyTakeaways: [
      'Tọa lạc tại Chánh Phú Hòa, kết nối trực tiếp trục ĐT741 và đường NE3 (lộ giới 22m) xuyên tâm khu đô thị.',
      'Nằm giữa cụm công nghiệp trọng điểm: KCN VSIP 2 (~5 phút), VSIP 2 Mở Rộng và KCN Mỹ Phước 1-2-3-4.',
      'Hưởng lợi trung và dài hạn từ trục Vành Đai 4 liên kết vùng kinh tế trọng điểm phía Nam.',
    ],
    sections: [
      {
        id: 'toa-do-truc-dt741-ne3',
        heading: '1. Tọa độ chiến lược ngay giao điểm ĐT741 và đường NE3 (22m)',
        paragraphs: [
          'Nhìn trên sơ đồ tổng thể khu vực Chánh Phú Hòa, Khu Đô Thị ARA Bình Minh sở hữu lợi thế hiếm có khi kết nối trực tiếp ra trục ĐT741 (Nguyễn Văn Thành) ở phía Tây và tuyến đường song hành – trục Sài Gòn – Lộc Ninh ở phía Đông, trong khi trục đường NE3 rộng 22m chạy ngang qua dự án.',
          'Cấu trúc kết nối đa hướng này giúp cư dân di chuyển linh hoạt theo nhiều lộ trình khác nhau về Thành phố Mới, khu trung tâm dịch vụ và các tuyến vành đai mà không phụ thuộc vào một con đường độc đạo.',
        ],
      },
      {
        id: 'ket-noi-cum-kcn-vsip-2-my-phuoc-3',
        heading: '2. Khoảng cách lý tưởng đến KCN VSIP 2 và KCN Mỹ Phước 3',
        paragraphs: [
          'Điểm mạnh thiết thực nhất của vị trí Khu Đô Thị ARA là khả năng tiếp cận nơi làm việc chỉ trong 5 phút di chuyển. Phía Đông dự án hướng trực tiếp sang KCN VSIP 2 Mở Rộng, trong khi phía Tây kết nối nhanh sang cụm KCN Mỹ Phước 1-2-3-4.',
          'Với người mua ở thực là kỹ sư, chuyên gia hoặc quản lý làm việc tại các khu công nghiệp này, khoảng cách 5 – 8 phút giúp tiết kiệm đáng kể thời gian đi lại mỗi ngày mà vẫn đảm bảo tách biệt khỏi tiếng ồn nhà xưởng.',
        ],
        bullets: [
          'Cách KCN VSIP 2 & VSIP 2 Mở Rộng: khoảng 5 phút di chuyển theo trục NE3 – ĐT25.',
          'Cách cụm KCN Mỹ Phước 3: kết nối nhanh qua trục NE3 và ĐT741.',
          'Cách Trung tâm Thành phố Mới & WTC: khoảng 8 phút.',
        ],
      },
      {
        id: 'tac-dong-cua-vanh-dai-4-va-luu-y-thuc-te',
        heading: '3. Triển vọng hạ tầng Vành Đai 4 và góc nhìn đánh giá khách quan',
        paragraphs: [
          'Tuyến Vành Đai 4 được định hướng là trục giao thông chiến lược kết nối 5 địa phương vùng kinh tế trọng điểm phía Nam (Đồng Nai – Bình Dương – TP.HCM – Long An – Bà Rịa Vũng Tàu). Khi các đoạn tuyến và nút giao hoàn thiện đồng bộ, thời gian lưu thông hàng hóa và đi lại liên vùng sẽ tiếp tục được rút ngắn.',
          'Ở góc nhìn khách quan, người mua cần xác định rõ mục tiêu: nếu mua để ở hoặc cho thuê gần VSIP 2, dự án đáp ứng tốt ngay nhờ khu dân cư và chợ Chánh Lưu đã hiện hữu; còn nếu đầu tư đón sóng hạ tầng Vành Đai 4, nên chuẩn bị tầm nhìn trung – dài hạn thay vì kỳ vọng lướt sóng ngắn hạn.',
        ],
      },
    ],
  },
  {
    id: 'ara-co-nen-mua-o-thuc-cho-thue',
    slug: 'co-nen-mua-nha-pho-khu-do-thi-ara-binh-minh',
    status: 'published',
    tag: '#PHÂN TÍCH',
    categoryName: 'Kinh Nghiệm Mua Nhà',
    date: '30/11/2026',
    isoDate: '2026-11-30',
    updatedDate: '30/11/2026',
    isoUpdatedDate: '2026-11-30',
    readTime: '6 phút đọc',
    title: 'Có Nên Mua Nhà Phố Khu Đô Thị ARA Bình Minh? Phân Tích Ở Thực & Cho Thuê',
    excerpt:
      'Đánh giá ưu điểm, những lưu ý cần kiểm tra kỹ và phân tích mức độ phù hợp của nhà phố ARA Bình Minh cho người mua ở thực lẫn nhà đầu tư cho thuê.',
    image: '/images/nha-pho-ara-1-tret-2-lau.webp',
    imageAlt: 'Phối cảnh minh họa nhà phố 1 trệt 2 lầu tại Khu Đô Thị ARA Bình Minh phù hợp ở thực và cho thuê',
    imageCaption: 'Phối cảnh minh họa: Thiết kế nhà phố 1 trệt 2 lầu tại Khu Đô Thị ARA đáp ứng đồng thời nhu cầu ở thực và cho thuê.',
    imageType: 'render',
    seoTitle: 'Có Nên Mua Khu Đô Thị ARA Bình Minh? Phân Tích Ưu Nhược Điểm Thực Tế',
    seoDescription:
      'Góc nhìn khách quan: Có nên mua nhà phố Khu Đô Thị ARA Bình Minh không? Đánh giá vị trí, giá từ 2,5 tỷ, nhu cầu thuê quanh VSIP 2 và những lưu ý pháp lý.',
    keywords: [
      'Có nên mua khu đô thị ARA',
      'Nhà phố ARA Bình Minh',
      'Bất động sản Chánh Phú Hòa',
      'Mua nhà gần KCN VSIP 2',
      'Kinh nghiệm mua nhà phố ARA',
    ],
    author: DEFAULT_AUTHOR,
    relatedHubPath: '/nha-pho-ara',
    relatedHubLabel: 'Xem chi tiết Thiết Kế Nhà Phố ARA 1 Trệt 2 Lầu',
    sources: [
      'Tổng hợp thông tin quy hoạch, hạ tầng thực địa và chính sách dự kiến Khu Đô Thị ARA Bình Minh.',
      'Nhận định phân tích chuyên môn của Phạm Văn Dũng – Địa ốc Á Châu (mang tính tham khảo hỗ trợ ra quyết định).',
    ],
    keyTakeaways: [
      'Phù hợp cao với nhóm khách hàng làm việc tại VSIP 2, Mỹ Phước 3, Thành phố Mới muốn sở hữu nhà liền thổ 1 trệt 2 lầu trong tầm giá dự kiến từ 2,5 tỷ.',
      'Hạ tầng đường nhựa, điện âm và công viên đã hiện hữu giúp giảm rủi ro so với các dự án mới chỉ trên bản vẽ.',
      'Người mua cần kiểm tra kỹ tiến độ bàn giao từng phân khu, hồ sơ pháp lý gốc và năng lực trả gốc sau giai đoạn ân hạn 36 tháng.',
    ],
    sections: [
      {
        id: 'ai-phu-hop-mua-o-thuc',
        heading: '1. Nhóm khách hàng mua ở thực nào phù hợp nhất với ARA Bình Minh?',
        paragraphs: [
          'Khu Đô Thị ARA Bình Minh đặc biệt phù hợp với các gia đình trẻ, kỹ sư, chuyên gia và hộ kinh doanh đang sinh sống hoặc làm việc quanh khu vực Chánh Phú Hòa, KCN VSIP 2, Mỹ Phước 3 và Thành phố Mới. Với diện tích lô 60m² – 100m² và kết cấu 1 trệt 2 lầu, không gian sinh hoạt đủ rộng cho gia đình 2 – 3 thế hệ.',
          'Ngoài ra, sự hiện diện sẵn của chợ Chánh Lưu, trường học các cấp và trạm y tế trong bán kính 3 – 6 phút giúp gia đình dọn về ở không bị rơi vào cảnh "đô thị bỏ trống thiếu dịch vụ".',
        ],
      },
      {
        id: 'danh-gia-khai-thac-cho-thue',
        heading: '2. Đánh giá tiềm năng khai thác cho thuê và dòng tiền thực tế',
        paragraphs: [
          'Với lợi thế sát cụm khu công nghiệp VSIP 2 và Mỹ Phước 3, nhu cầu thuê nhà nguyên căn cho chuyên gia nước ngoài, quản lý nhà máy hoặc kết hợp mở văn phòng – dịch vụ thương mại trên các trục đường lớn (NE3 22m, trục shophouse) là nhu cầu có thật.',
          'Trong 2 năm đầu nhận nhà, chính sách thuê lại 12 triệu đồng/tháng áp dụng cho 50 căn đầu tiên là bước đệm dòng tiền đáng chú ý. Về dài hạn sau thời gian cam kết, mức giá thuê thực tế sẽ phụ thuộc vào tỷ lệ dân cư về ở, chất lượng hoàn thiện nội thất và vị trí tuyến đường của từng căn.',
        ],
      },
      {
        id: '4-luu-y-can-kiem-tra-truoc-khi-xuong-tien',
        heading: '3. 4 điểm cần kiểm tra kỹ trước khi quyết định đặt mua',
        paragraphs: [
          'Để việc mua nhà phố tại Khu Đô Thị ARA Bình Minh an toàn và tối ưu nhất, khách hàng nên thực hiện đủ 4 bước thẩm định thực tế trước khi ký thỏa thuận:',
        ],
        bullets: [
          'Đi khảo sát thực tế công trường vào cả ban ngày lẫn chiều tối để đánh giá hạ tầng, mật độ dân cư và đường kết nối.',
          'Yêu cầu xem trực tiếp hồ sơ pháp lý (quy hoạch 1/500, giấy phép xây dựng, tiến độ ra sổ hồng từng giai đoạn) và đọc kỹ điều khoản Hợp đồng mua bán.',
          'Tính toán bài toán tài chính bao gồm cả giai đoạn sau ưu đãi lãi suất 24 tháng và sau ân hạn gốc 36 tháng nếu vay ngân hàng.',
          'So sánh đơn giá, hướng nhà, lộ giới đường trước nhà (12m, 16m, 18m hay 22m) để chọn vị trí phù hợp đúng mục đích ở hay kinh doanh.',
        ],
        highlightBox: {
          title: 'Tư vấn khách quan theo nhu cầu thực tế',
          content:
            'Mỗi khách hàng có mức vốn tự có và mục tiêu khác nhau. Bạn có thể liên hệ trực tiếp Phạm Văn Dũng (0972.114.877) để nhận bảng tính dòng tiền cá nhân hóa và lịch đi xem dự án miễn phí.',
        },
      },
    ],
  },
];

export const PUBLISHED_ARTICLES: ProjectArticle[] = ARA_ARTICLES.filter(
  (article) => article.status === 'published'
);

export function getArticleBySlug(slug: string): ProjectArticle | undefined {
  return PUBLISHED_ARTICLES.find((article) => article.slug === slug);
}

/**
 * Kế hoạch 20 chủ đề Content SEO Topic Cluster (Khu Đô Thị ARA Bình Minh)
 * - 6 chủ đề đã xuất bản dựa trên dữ liệu đã xác thực.
 * - 14 chủ đề ở trạng thái bản nháp (draft) kèm danh sách dữ liệu thực tế cần chủ website bổ sung trước khi xuất bản.
 */
export const CONTENT_PLAN_20_TOPICS: ContentPlanTopic[] = [
  { order: 1, topic: 'Khu đô thị ARA Bình Minh là gì?', targetKeyword: 'Khu đô thị ARA Bình Minh', status: 'published', linkedPath: '/bai-viet/khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu' },
  { order: 2, topic: 'Khu đô thị ARA Bình Minh ở đâu?', targetKeyword: 'Vị trí khu đô thị ARA', status: 'published', linkedPath: '/vi-tri' },
  { order: 3, topic: 'Bảng giá nhà phố ARA Bình Minh mới nhất', targetKeyword: 'Bảng giá ARA Bình Minh', status: 'published', linkedPath: '/bang-gia' },
  { order: 4, topic: 'Phân tích vị trí khu đô thị ARA & kết nối VSIP 2 – Vành Đai 4', targetKeyword: 'Phân tích vị trí khu đô thị ARA', status: 'published', linkedPath: '/bai-viet/vi-tri-khu-do-thi-ara-ket-noi-vsip-2-va-vanh-dai-4' },
  { order: 5, topic: 'Pháp lý khu đô thị ARA có gì?', targetKeyword: 'Pháp lý khu đô thị ARA', status: 'published', linkedPath: '/phap-ly' },
  { order: 6, topic: 'Chủ đầu tư khu đô thị ARA là ai?', targetKeyword: 'Chủ đầu tư khu đô thị ARA', status: 'published', linkedPath: '/chu-dau-tu' },
  { order: 7, topic: 'Thiết kế nhà phố ARA 1 trệt 2 lầu', targetKeyword: 'Nhà phố ARA 1 trệt 2 lầu', status: 'published', linkedPath: '/nha-pho-ara' },
  { order: 8, topic: 'Mặt bằng tổng thể khu đô thị ARA', targetKeyword: 'Mặt bằng khu đô thị ARA', status: 'published', linkedPath: '/mat-bang' },
  { order: 9, topic: 'Tiến độ xây dựng ARA Bình Minh', targetKeyword: 'Tiến độ khu đô thị ARA', status: 'published', linkedPath: '/bai-viet/cap-nhat-tien-do-xay-dung-va-phap-ly-so-hong-khu-do-thi-ara' },
  { order: 10, topic: 'Kết nối từ ARA đến khu công nghiệp VSIP 2', targetKeyword: 'Nhà phố gần VSIP 2', status: 'draft', requiredDataNote: 'Cần bổ sung ảnh đo khoảng cách Google Maps thực tế & thời gian di chuyển giờ cao điểm.' },
  { order: 11, topic: 'Chính sách thanh toán và hỗ trợ vay ngân hàng', targetKeyword: 'Chính sách thanh toán ARA', status: 'published', linkedPath: '/bai-viet/bai-toan-dong-tien-so-huu-nha-pho-ara-2-5-ty-lai-suat-7-2' },
  { order: 12, topic: 'Có nên mua nhà tại ARA Bình Minh?', targetKeyword: 'Có nên mua khu đô thị ARA', status: 'published', linkedPath: '/bai-viet/co-nen-mua-nha-pho-khu-do-thi-ara-binh-minh' },
  { order: 13, topic: 'Tiềm năng phát triển khu vực Chánh Phú Hòa', targetKeyword: 'Bất động sản Chánh Phú Hòa', status: 'draft', requiredDataNote: 'Cần bổ sung số liệu quy hoạch hành chính mới nhất và danh mục dự án hạ tầng công bố chính thức tại Chánh Phú Hòa.' },
  { order: 14, topic: 'Chi phí sở hữu nhà phố ARA (thuế, phí công chứng, phí quản lý)', targetKeyword: 'Chi phí mua nhà phố ARA', status: 'draft', requiredDataNote: 'Cần xác nhận biểu phí quản lý vận hành dự kiến, lệ phí trước bạ và danh mục vật liệu bàn giao chi tiết từ CĐT.' },
  { order: 15, topic: 'Hướng dẫn tham quan dự án ARA Bình Minh', targetKeyword: 'Tham quan dự án ARA Bình Minh', status: 'draft', requiredDataNote: 'Cần bổ sung tọa độ ghim Google Maps chính xác của nhà mẫu/văn phòng bán hàng và lịch xe đưa đón cố định.' },
  { order: 16, topic: 'So sánh ARA với các dự án lân cận', targetKeyword: 'So sánh dự án Chánh Phú Hòa', status: 'draft', requiredDataNote: 'Cần dữ liệu giá bán và pháp lý xác thực tại cùng thời điểm của 2–3 dự án lân cận để so sánh khách quan.' },
  { order: 17, topic: 'Tiện ích sống tại khu đô thị ARA', targetKeyword: 'Tiện ích khu đô thị ARA', status: 'published', linkedPath: '/bai-viet/khong-gian-song-xanh-va-he-tien-ich-noi-khu-khu-do-thi-ara' },
  { order: 18, topic: 'Những lưu ý khi mua nhà phố tại ARA', targetKeyword: 'Lưu ý mua nhà phố ARA', status: 'draft', requiredDataNote: 'Cần bổ sung mẫu Hợp đồng mua bán và tiến độ thanh toán 20 đợt chi tiết theo từng mốc xây dựng.' },
  { order: 19, topic: 'Phân tích nhu cầu ở thực và cho thuê quanh VSIP 2', targetKeyword: 'Thuê nhà gần VSIP 2', status: 'draft', requiredDataNote: 'Cần khảo sát mặt bằng giá thuê thực tế nhà phố 1 trệt 2 lầu hiện hữu quanh Chánh Phú Hòa – VSIP 2.' },
  { order: 20, topic: 'Giải đáp các câu hỏi thường gặp về dự án', targetKeyword: 'Hỏi đáp Khu đô thị ARA', status: 'published', linkedPath: '/#cau-hoi-thuong-gap' },
];
