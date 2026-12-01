/**
 * Dữ liệu tổng hợp dự án Khu Đô Thị ARA Bình Minh (Khu nhà ở Bình Minh)
 * Ảnh đã được tối ưu định dạng WebP đặt tại /public/images/
 */

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  alt: string;
  imageType: 'render' | 'actual';
  category: 'render' | 'actual' | 'map' | 'plan';
  caption: string;
  width: number;
  height: number;
}

export interface AmenityItem {
  icon: string;
  title: string;
  desc: string;
  time?: string;
  category: 'internal' | 'external';
}

export const PROJECT_DETAILS = {
  name: 'Khu Đô Thị ARA Bình Minh',
  shortName: 'Khu Đô Thị ARA',
  legalName: 'Khu nhà ở Bình Minh',
  slogan: 'Khu Đô Thị Sinh Thái – Kiến Tạo Giá Trị Sống',
  tagline: 'Không gian sống xanh lý tưởng với quy hoạch bài bản, hạ tầng đồng bộ và tiềm năng tăng trưởng bền vững',
  developer: 'Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh',
  location: 'Chánh Phú Hòa, mặt tiền trục ĐT741 – NE3, liền kề KCN VSIP 2 & Vành Đai 4, TP. Hồ Chí Minh',
  shortLocation: 'Chánh Phú Hòa, TP. Hồ Chí Minh (Liền kề VSIP 2 & Vành Đai 4)',
  scale: '193.319,7 m² (19,3 ha)',
  totalProducts: '1.305 sản phẩm',
  productTypes: 'Nhà phố hoàn thiện (1 trệt 2 lầu), Shophouse thương mại, Nhà ở xã hội thấp tầng (310 căn)',
  landArea: 'Đa dạng từ 60m² – 100m² (căn góc linh hoạt tới 120m²)',
  houseSpec: 'Nhà 1 trệt 2 lầu bàn giao hoàn thiện',
  expectedPrice: 'Dự kiến từ 2,5 Tỷ đồng / căn nhà phố 1 trệt 2 lầu hoàn thiện',
  constructionDensity: '48% – 59,5% (dành quỹ đất cho cảnh quan cây xanh và tiện ích sinh thái)',
  legalStatus: 'Quy hoạch chi tiết 1/500 (Khu nhà ở Bình Minh), hạ tầng đồng bộ, định hướng cấp sổ hồng riêng sở hữu lâu dài',
  internalAmenitiesSummary: 'Công viên sinh thái trung tâm, đại lộ shophouse thương mại, trường mầm non nội khu, khu vui chơi trẻ em, sân thể thao đa năng, an ninh 24/7',
  handoverTime: 'Hạ tầng kỹ thuật đã hiện hữu · Bàn giao nhà dự kiến theo phân khu từ Quý IV/2026 – 2027',
  infrastructure: 'Điện âm 100%, nước máy tiêu chuẩn đô thị, đường trải nhựa 12m – 22m, vỉa hè rộng rợp bóng cây xanh',
  hotline: '0972 114 877',
  hotlineDisplay: '0972.114.877',
  zaloUrl: 'https://zalo.me/0972114877',
};

export const CORE_PILLARS = [
  {
    index: '01',
    title: 'Vị Trí Đắc Địa – Tâm Điểm Đô Thị',
    desc: 'Tọa lạc tại khu vực Chánh Phú Hòa đông dân cư sầm uất với hạ tầng hiện đại, đón đầu làn sóng đô thị hóa mạnh mẽ phía Bắc TP.HCM.',
    highlight: 'Khu vực phát triển năng động',
  },
  {
    index: '02',
    title: 'Siêu Kết Nối Giao Thông Liên Vùng',
    desc: 'Nằm gần giao điểm các tuyến huyết mạch: ĐT741, Vành Đai 4 liên kết TP.HCM – Bình Dương – Đồng Nai – Long An và đường song hành.',
    highlight: 'Giao thoa các trục giao thông trọng điểm',
  },
  {
    index: '03',
    title: 'Tiềm Năng An Cư & Khai Thác Cho Thuê',
    desc: 'Hưởng lợi từ nguồn cầu ở thực và thuê nhà của đội ngũ chuyên gia, kỹ sư tại các đại khu công nghiệp VSIP 2, VSIP 2 Mở Rộng và Mỹ Phước 3.',
    highlight: 'Nhu cầu ở thực và cho thuê hiện hữu',
  },
  {
    index: '04',
    title: 'Sản Phẩm Hoàn Thiện – Giá Hợp Lý',
    desc: 'Nhà phố 1 trệt 2 lầu bàn giao hoàn thiện với mức giá dự kiến chỉ từ 2,5 tỷ đồng, phù hợp gia đình trẻ an cư hoặc khai thác kinh doanh.',
    highlight: 'Bàn giao hoàn thiện dự kiến từ 2,5 tỷ',
  },
];

export const SALES_POLICIES = [
  {
    id: 1,
    title: 'Chiết Khấu Thanh Toán Lên Đến 7,5%',
    desc: 'Tổng chiết khấu gồm chiết khấu phương thức thanh toán kết hợp 1,5% ưu đãi mở bán theo từng chính sách áp dụng.',
    badge: 'Ưu đãi thanh toán',
    icon: 'Percent',
  },
  {
    id: 2,
    title: 'Cam Kết Thuê Lại 12 Triệu/Tháng Trong 24 Tháng',
    desc: 'Áp dụng cho 50 căn đầu tiên từ khi nhận nhà và hoàn thiện nội thất, hỗ trợ tạo dòng tiền ổn định trong 2 năm đầu.',
    badge: '50 căn đầu tiên',
    icon: 'Key',
  },
  {
    id: 3,
    title: 'Hỗ Trợ Lãi Suất 7,2%/Năm Cố Định & Ân Hạn Gốc 36 Tháng',
    desc: 'Ngân hàng đối tác Vietbank hỗ trợ vay đến 70% giá trị hợp đồng, cố định lãi suất 7,2%/năm trong 24 tháng đầu và ân hạn gốc 36 tháng.',
    badge: 'Đối tác Vietbank',
    icon: 'TrendingDown',
  },
  {
    id: 4,
    title: '4 Phương Án Thanh Toán Linh Hoạt',
    desc: 'Khách hàng chủ động lựa chọn thanh toán nhanh 70%, vay ngân hàng 70%, thanh toán nhanh 50% hoặc thanh toán chuẩn 20 đợt theo tiến độ.',
    badge: 'Tối ưu dòng tiền',
    icon: 'Coins',
  },
  {
    id: 5,
    title: 'Chương Trình Mua Được Nhà – Đón Lộc ARA',
    desc: 'Chương trình tri ân bốc thăm dành cho 200 căn ký HĐMB đầu tiên với 100 giải thưởng, bao gồm ô tô VinFast VF7, VF3 và các giải tiền mặt.',
    badge: '200 căn đầu tiên',
    icon: 'FileCheck2',
  },
];

export const CONNECTIVITY_MILESTONES = [
  {
    time: '3 phút',
    place: 'Chợ Chánh Lưu & Trung Tâm Mua Sắm',
    desc: 'Siêu thị Bách Hóa Xanh, Điện Máy Xanh và chuỗi cửa hàng tiện ích hiện hữu.',
  },
  {
    time: '4 phút',
    place: 'Hệ Thống Giáo Dục & Hành Chính',
    desc: 'UBND phường, trường học các cấp từ mầm non đến THCS – THPT chất lượng.',
  },
  {
    time: '5 phút',
    place: 'Đại Khu Công Nghiệp VSIP 2 & Mỹ Phước 3',
    desc: 'Liền kề thủ phủ công nghiệp với hàng chục nghìn chuyên gia và kỹ sư sinh sống, làm việc.',
  },
  {
    time: '6 phút',
    place: 'Trạm Y Tế & Bệnh Viện Đa Khoa',
    desc: 'Hệ thống y tế chăm sóc sức khỏe hiện đại phục vụ cư dân 24/7.',
  },
  {
    time: '7 phút',
    place: 'Đại Học Quốc Tế Miền Đông',
    desc: 'Môi trường đại học đạt chuẩn quốc tế liền kề khu đô thị.',
  },
  {
    time: '8 phút',
    place: 'Trung Tâm Thành Phố Mới & WTC',
    desc: 'Trung tâm hành chính, công viên trung tâm 75ha và Trung tâm Thương mại Thế giới.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'hero-1',
    url: '/images/khu-do-thi-ara-binh-minh.webp',
    title: 'Toàn cảnh Khu Đô Thị ARA Bình Minh nhìn từ trên cao',
    alt: 'Phối cảnh minh họa toàn cảnh Khu Đô Thị ARA Bình Minh quy mô 19,3 ha tại Chánh Phú Hòa',
    imageType: 'render',
    category: 'render',
    caption: 'Phối cảnh minh họa: Tổng thể 19,3 ha quy hoạch bàn cờ hiện đại với mảng xanh sinh thái đồng bộ.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'hero-2',
    url: '/images/nha-pho-ara-1-tret-2-lau.webp',
    title: 'Kiến trúc nhà phố ARA Bình Minh 1 trệt 2 lầu hoàn thiện',
    alt: 'Phối cảnh minh họa dãy nhà phố ARA Bình Minh 1 trệt 2 lầu thiết kế hiện đại với ban công xanh',
    imageType: 'render',
    category: 'render',
    caption: 'Phối cảnh minh họa: Dãy nhà phố hoàn thiện đồng bộ với mặt tiền thoáng rộng và cây xanh ban công.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'hero-3',
    url: '/images/shophouse-khu-do-thi-ara.webp',
    title: 'Shophouse thương mại mặt tiền đại lộ Khu Đô Thị ARA',
    alt: 'Phối cảnh minh họa dãy shophouse thương mại tại mặt tiền trục đường lớn Khu Đô Thị ARA Bình Minh',
    imageType: 'render',
    category: 'render',
    caption: 'Phối cảnh minh họa: Không gian kinh doanh shophouse sôi động kết hợp không gian sống tiện nghi.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'hero-4',
    url: '/images/dai-lo-thuong-mai-ara.webp',
    title: 'Trục đại lộ trung tâm và vỉa hè cây xanh Khu Đô Thị ARA',
    alt: 'Phối cảnh minh họa đại lộ thương mại rộng 22m trải nhựa điện âm tại Khu Đô Thị ARA Bình Minh',
    imageType: 'render',
    category: 'render',
    caption: 'Phối cảnh minh họa: Trục đường chính rộng thoáng, hạ tầng điện âm 100% và vỉa hè rợp bóng cây.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'hero-5',
    url: '/images/cong-vien-sinh-thai-ara.webp',
    title: 'Công viên sinh thái trung tâm tại Khu Đô Thị ARA Bình Minh',
    alt: 'Phối cảnh minh họa công viên sinh thái trung tâm với đường dạo bộ và mảng xanh tại Khu Đô Thị ARA',
    imageType: 'render',
    category: 'render',
    caption: 'Phối cảnh minh họa: Lá phổi xanh giữa lòng đô thị với lối dạo bộ và không gian thư giãn cho cư dân.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'map-overview',
    url: '/images/tong-quan-khu-do-thi-ara.webp',
    title: 'Phối cảnh tổng thể Khu Đô Thị ARA Bình Minh',
    alt: 'Phối cảnh minh họa tổng thể Khu Đô Thị ARA Bình Minh 19,3 ha quy hoạch sinh thái',
    imageType: 'render',
    category: 'map',
    caption: 'Phối cảnh minh họa: Quy mô 19,3 ha gồm 1.305 sản phẩm nhà phố, shophouse và nhà ở xã hội.',
    width: 1600,
    height: 900,
  },
  {
    id: 'map-location',
    url: '/images/vi-tri-ara-binh-minh.webp',
    title: 'Bản đồ vị trí kết nối giao thông Khu Đô Thị ARA',
    alt: 'Bản đồ minh họa vị trí Khu Đô Thị ARA Bình Minh kết nối trục ĐT741, Vành Đai 4 và KCN VSIP 2',
    imageType: 'render',
    category: 'map',
    caption: 'Sơ đồ vị trí kết nối giao thông chiến lược ĐT741, đường NE3 và Vành Đai 4.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'map-amenities',
    url: '/images/tien-ich-khu-do-thi-ara.webp',
    title: 'Sơ đồ tiện ích vệ tinh 3 – 8 phút quanh Khu Đô Thị ARA',
    alt: 'Sơ đồ liên kết tiện ích ngoại khu bán kính 3 đến 8 phút từ Khu Đô Thị ARA Bình Minh',
    imageType: 'render',
    category: 'map',
    caption: 'Mạng lưới liên kết tiện ích hành chính, thương mại, giáo dục và y tế trong 3 – 8 phút.',
    width: 1600,
    height: 1200,
  },
  {
    id: 'map-masterplan',
    url: '/images/mat-bang-khu-do-thi-ara.webp',
    title: 'Sơ đồ mặt bằng tổng thể Khu Đô Thị ARA Bình Minh',
    alt: 'Sơ đồ mặt bằng tổng thể phân lô Khu Đô Thị ARA Bình Minh quy mô 19,3 ha và hệ thống trục đường nội bộ',
    imageType: 'render',
    category: 'plan',
    caption: 'Sơ đồ quy hoạch tổng thể 19,3 ha với trục đường nội khu 12m – 22m kết nối bàn cờ.',
    width: 2200,
    height: 1400,
  },
];

export const ACTUAL_PROGRESS_PHOTOS = [
  {
    id: 'actual-1',
    url: '/images/tien-do-xay-dung-ara-1.webp',
    title: 'Ảnh thực tế dãy nhà phố 1 trệt 2 lầu Khu Đô Thị ARA',
    alt: 'Ảnh thực tế dãy nhà phố 1 trệt 2 lầu đang hoàn thiện mặt ngoài tại Khu Đô Thị ARA Bình Minh',
    desc: 'Ảnh chụp thực tế công trường (cập nhật 11/2026): Các dãy nhà phố hoàn thiện mặt ngoài khang trang cùng vỉa hè lát đá.',
    capturedDate: '11/2026',
  },
  {
    id: 'actual-2',
    url: '/images/tien-do-xay-dung-ara-2.webp',
    title: 'Ảnh thực tế tuyến đường nội bộ trải nhựa và hạ tầng điện âm',
    alt: 'Ảnh thực tế đường nhựa nội bộ rộng rãi và hạ tầng điện âm hoàn thiện tại Khu Đô Thị ARA Bình Minh',
    desc: 'Ảnh chụp thực tế công trường (cập nhật 11/2026): Tuyến đường nội bộ trải nhựa 12m – 22m, vỉa hè cây xanh đồng bộ.',
    capturedDate: '11/2026',
  },
  {
    id: 'actual-3',
    url: '/images/tien-do-xay-dung-ara-3.webp',
    title: 'Ảnh thực tế thi công hạ tầng và cảnh quan khu đô thị',
    alt: 'Ảnh thực tế hạ tầng giao thông và không gian cảnh quan hiện hữu tại dự án Khu Đô Thị ARA Bình Minh',
    desc: 'Ảnh chụp thực tế công trường (cập nhật 11/2026): Không gian thông thoáng với hạ tầng điện âm và chiếu sáng đô thị.',
    capturedDate: '11/2026',
  },
  {
    id: 'actual-4',
    url: '/images/tien-do-xay-dung-ara-4.webp',
    title: 'Ảnh thực tế trục giao thông kết nối thẳng ra ĐT741',
    alt: 'Ảnh thực tế trục đường nội khu kết nối trực tiếp ra đường lớn và khu dân cư hiện hữu quanh Khu Đô Thị ARA',
    desc: 'Ảnh chụp thực tế công trường (cập nhật 11/2026): Kết nối thông suốt ra khu dân cư Chánh Phú Hòa và trục ĐT741.',
    capturedDate: '11/2026',
  },
  {
    id: 'actual-5',
    url: '/images/tien-do-xay-dung-ara-5.webp',
    title: 'Ảnh thực tế công viên trung tâm và cây xanh hoàn thiện',
    alt: 'Ảnh thực tế công viên trung tâm với thảm hoa và lối dạo bộ đã hình thành tại Khu Đô Thị ARA Bình Minh',
    desc: 'Ảnh chụp thực tế công trường (cập nhật 11/2026): Công viên cây xanh, lối dạo bộ và tiểu cảnh đã phủ xanh toàn khu.',
    capturedDate: '11/2026',
  },
  {
    id: 'actual-6',
    url: '/images/tien-do-xay-dung-ara-6.webp',
    title: 'Ảnh thực tế góc nhìn toàn khu và khu dân cư bao quanh',
    alt: 'Ảnh thực tế toàn cảnh công trường Khu Đô Thị ARA Bình Minh bao bọc bởi khu dân cư Chánh Phú Hòa',
    desc: 'Ảnh chụp thực tế công trường (cập nhật 11/2026): Vị trí liền kề khu dân cư hiện hữu và các khu công nghiệp lớn.',
    capturedDate: '11/2026',
  },
];

export const MAP_IMAGES = {
  overviewBanner: '/images/tong-quan-khu-do-thi-ara.webp',
  locationMap: '/images/vi-tri-ara-binh-minh.webp',
  amenitiesMap: '/images/tien-ich-khu-do-thi-ara.webp',
  masterPlan: '/images/mat-bang-khu-do-thi-ara.webp',
  vf7Prize: '/images/uu-dai-don-loc-ara-vf7.webp',
  policyPattern: '/images/hoa-tiet-nen-chinh-sach-ara.webp',
};

export const FAQ_LIST = [
  {
    q: 'Vị trí Khu Đô Thị ARA Bình Minh ở đâu và kết nối giao thông như thế nào?',
    a: 'Khu Đô Thị ARA Bình Minh tọa lạc tại khu vực Chánh Phú Hòa, mặt tiền trục giao thông huyết mạch ĐT741 và đường NE3 (lộ giới 22m), liền kề KCN VSIP 2, VSIP 2 Mở Rộng và KCN Mỹ Phước 3. Từ dự án chỉ mất khoảng 5 phút đến KCN VSIP 2, 8 phút đến Thành phố Mới và kết nối thuận tiện tuyến Vành Đai 4 liên kết vùng kinh tế trọng điểm phía Nam.',
  },
  {
    q: 'Pháp lý dự án Khu Đô Thị ARA Bình Minh gồm những gì, có sổ hồng riêng không?',
    a: 'Dự án Khu Đô Thị ARA (tên pháp lý: Khu nhà ở Bình Minh) được triển khai theo quy hoạch chi tiết 1/500 với hạ tầng kỹ thuật điện âm – nước máy – đường trải nhựa 12m–22m đã hiện hữu. Sản phẩm nhà phố và shophouse được định hướng cấp sổ hồng riêng từng căn sở hữu lâu dài. Khách hàng có thể liên hệ chuyên viên tư vấn để kiểm tra trực tiếp hồ sơ pháp lý mới nhất trước khi giao dịch.',
  },
  {
    q: 'Giá bán nhà phố Khu Đô Thị ARA Bình Minh là bao nhiêu?',
    a: 'Mức giá dự kiến tại Khu Đô Thị ARA Bình Minh chỉ từ 2,5 tỷ đồng/căn nhà phố 1 trệt 2 lầu hoàn thiện (giá thực tế từng căn phụ thuộc vị trí, diện tích lô 60m² – 100m² và thời điểm công bố giỏ hàng). Khách hàng còn có thể lựa chọn 4 phương án thanh toán với tổng chiết khấu tối đa 7,5% theo chính sách áp dụng.',
  },
  {
    q: 'Chính sách vay ngân hàng và cam kết thuê lại tại Khu Đô Thị ARA ra sao?',
    a: 'Theo phương án tài chính giới thiệu, ngân hàng đối tác Vietbank hỗ trợ cho vay tối đa 70% giá trị hợp đồng, cố định lãi suất 7,2%/năm trong 24 tháng đầu và ân hạn nợ gốc 36 tháng. Đối với 50 căn đầu tiên, chính sách cam kết thuê lại 12 triệu đồng/tháng trong 24 tháng (từ khi nhận nhà và hoàn thiện nội thất) giúp giảm đáng kể áp lực chi phí lãi vay hàng tháng.',
  },
  {
    q: 'Chủ đầu tư Khu Đô Thị ARA Bình Minh là ai và tiến độ xây dựng hiện tại thế nào?',
    a: 'Chủ đầu tư dự án là Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh. Ghi nhận thực tế tại công trường cho thấy hệ thống đường trải nhựa 12m – 22m, điện âm, vỉa hè cây xanh và công viên trung tâm đã hiện hữu; các dãy nhà phố 1 trệt 2 lầu đang tiếp tục được thi công và dự kiến bàn giao theo phân khu từ Quý IV/2026 đến 2027.',
  },
];
