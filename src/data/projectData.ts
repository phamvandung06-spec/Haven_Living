/**
 * Dữ liệu chính thức Khu Đô Thị ARA
 */
import heroSlide1 from '../assets/images/regenerated_image_1793264382476.jpg';
import heroSlide2 from '../assets/images/regenerated_image_1795667592701.jpg';
import heroSlide3 from '../assets/images/regenerated_image_1795667602647.png';
import heroSlide4 from '../assets/images/regenerated_image_1793264417080.jpg';
import heroSlide5 from '../assets/images/regenerated_image_1795667597609.png';
import overviewBannerImg from '../assets/images/regenerated_image_1793264387101.png';
import locationMapImg from '../assets/images/regenerated_image_1793264392013.png';
import amenitiesMapImg from '../assets/images/regenerated_image_1793264397652.png';
import progress1Img from '../assets/images/regenerated_image_1793264401316.jpg';
import progress2Img from '../assets/images/regenerated_image_1793264407546.jpg';
import progress3Img from '../assets/images/regenerated_image_1794292410330.jpg';
import progress4Img from '../assets/images/regenerated_image_1793264411827.jpg';
import progress5Img from '../assets/images/regenerated_image_1794292413388.jpg';
import progress6Img from '../assets/images/regenerated_image_1793264414471.jpg';

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'render' | 'actual' | 'map' | 'plan';
  caption: string;
}

export interface AmenityItem {
  icon: string;
  title: string;
  desc: string;
  time?: string;
  category: 'internal' | 'external';
}

export const PROJECT_DETAILS = {
  name: 'Khu đô thị ARA',
  legalName: 'Khu nhà ở Bình Minh',
  slogan: 'Khu Đô Thị Sinh Thái – Kiến Tạo Giá Trị Sống',
  tagline: 'Không gian sống xanh lý tưởng với quy hoạch bài bản, hạ tầng đồng bộ và tiềm năng tăng trưởng bền vững',
  developer: 'Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh',
  location: 'Mặt tiền trục ĐT741 – NE3, liền kề KCN VSIP 2 & Vành Đai 4, TP. Hồ Chí Minh',
  scale: '193.319,7 m² (19,3 ha)',
  totalProducts: '1.305 sản phẩm',
  productTypes: 'Nhà phố hoàn thiện (1 trệt 2 lầu), Shophouse thương mại, Nhà ở xã hội thấp tầng (310 căn)',
  landArea: 'Đa dạng từ 60m² – 100m² (linh hoạt tới 120m²)',
  houseSpec: 'Nhà 1 trệt 2 lầu bàn giao hoàn thiện',
  expectedPrice: 'Chỉ từ 2,5 Tỷ đồng / căn nhà phố 1 trệt 2 lầu hoàn thiện',
  constructionDensity: '48% – 59,5% (dành tối đa diện tích cho cảnh quan cây xanh và tiện ích sinh thái)',
  legalStatus: 'Quy hoạch chi tiết 1/500, giấy phép xây dựng đầy đủ, sổ hồng riêng sở hữu lâu dài',
  internalAmenitiesSummary: 'Công viên sinh thái trung tâm, đại lộ shophouse thương mại, trường mầm non nội khu, khu vui chơi trẻ em, sân thể thao đa năng, an ninh 24/7',
  handoverTime: 'Hạ tầng hoàn thiện 100% · Bàn giao nhà dự kiến theo phân khu từ Quý IV/2026 – 2027',
  infrastructure: 'Điện âm 100%, nước máy tiêu chuẩn đô thị, đường trải nhựa 12m – 22m, vỉa hè rộng rợp bóng cây xanh',
  hotline: '0972 114 877',
  hotlineDisplay: '0972.114.877',
  zaloUrl: 'https://zalo.me/0972114877',
};

export const CORE_PILLARS = [
  {
    index: '01',
    title: 'Vị Trí Đắc Địa – Tâm Điểm Đô Thị',
    desc: 'Tọa lạc tại khu đông dân cư sầm uất với hạ tầng hiện đại, đón đầu làn sóng đô thị hóa mạnh mẽ và mở rộng trung tâm phát triển của khu vực.',
    highlight: 'Khu vực phát triển năng động bậc nhất',
  },
  {
    index: '02',
    title: 'Siêu Kết Nối Giao Thông Liên Vùng',
    desc: 'Nằm ngay giao điểm 3 tuyến huyết mạch: ĐT741, Vành Đai 4 liên kết TP.HCM – Bình Dương – Đồng Nai – Long An, và đường song hành đường sắt.',
    highlight: 'Giao thoa 3 trục giao thông trọng điểm',
  },
  {
    index: '03',
    title: 'Tiềm Năng Tăng Giá Vượt Trội',
    desc: 'Hưởng lợi trực tiếp từ tốc độ lấp đầy nhanh chóng của các đại khu công nghiệp VSIP 2, VSIP 2 Mở Rộng, KCN Mỹ Phước 3 với hàng chục vạn chuyên gia, kỹ sư.',
    highlight: 'Thặng dư giá trị & tính thanh khoản cao',
  },
  {
    index: '04',
    title: 'Sản Phẩm Hoàn Thiện – Giá Hợp Lý',
    desc: 'Nhà phố 1 trệt 2 lầu bàn giao hoàn thiện với mức giá chỉ từ 2,5 tỷ đồng. Cơ hội sở hữu nhà liền thổ khang trang vừa an cư vừa khai thác kinh doanh cho thuê.',
    highlight: 'Bàn giao hoàn thiện chỉ từ 2,5 tỷ',
  },
];

export const SALES_POLICIES = [
  {
    id: 1,
    title: 'Chiết Khấu 5% – 10%',
    desc: 'Áp dụng trực tiếp theo giá trị hợp đồng, mang đến mức tiết kiệm ban đầu tối đa cho khách hàng mua đợt đầu.',
    badge: 'Ưu đãi lớn',
    icon: 'Percent',
  },
  {
    id: 2,
    title: 'Cam Kết Thuê Lại Trong 2 Năm',
    desc: 'Chủ đầu tư cam kết thuê lại ngay sau khi nhận bàn giao nhà, tạo nguồn thu nhập thụ động bền vững từ 10 - 15 triệu/tháng.',
    badge: 'Đảm bảo dòng tiền',
    icon: 'Key',
  },
  {
    id: 3,
    title: 'Hỗ Trợ Lãi Suất 7,2%/Năm Cố Định & Ân Hạn Gốc 36 Tháng',
    desc: 'Gói hỗ trợ tài chính đặc biệt cố định lãi suất chỉ 7,2%/năm trong 2 năm đầu tiên kết hợp ân hạn nợ gốc trong 36 tháng, giúp nhẹ gánh tài chính tối đa.',
    badge: 'An tâm tài chính',
    icon: 'TrendingDown',
  },
  {
    id: 4,
    title: 'Ưu Đãi Thanh Toán Sớm',
    desc: 'Khách hàng có sẵn nguồn tài chính thanh toán nhanh nhận ngay mức sinh lời cao hơn lãi suất tiền gửi ngân hàng.',
    badge: 'Tối ưu vốn',
    icon: 'Coins',
  },
  {
    id: 5,
    title: 'Hỗ Trợ Hồ Sơ Vay Ngân Hàng',
    desc: 'Ngân hàng đối tác chiến lược hỗ trợ giải ngân đến 70% giá trị hợp đồng, thời hạn vay linh hoạt đến 25 năm, thẩm định nhanh chóng.',
    badge: 'Thủ tục 48h',
    icon: 'FileCheck2',
  },
];

export const CONNECTIVITY_MILESTONES = [
  {
    time: '3 Phút',
    place: 'Chợ Chánh Lưu, Bách Hóa Xanh, Trường Tiểu học & THCS',
    desc: 'Đầy đủ trường học từ mầm non đến trung học, chợ dân sinh mua sắm tươi ngon mỗi ngày.',
    type: 'essential',
  },
  {
    time: '4 Phút',
    place: 'UBND Phường, Trạm Y Tế, Trung Tâm Văn Hóa',
    desc: 'Giải quyết các thủ tục hành chính, dịch vụ công và chăm sóc y tế nhanh chóng thuận tiện.',
    type: 'admin',
  },
  {
    time: '5 Phút',
    place: 'Khu Công Nghiệp VSIP 2 & VSIP 2 Mở Rộng',
    desc: 'Thủ phủ công nghiệp công nghệ cao kiểu mẫu quy tụ hàng ngàn chuyên gia nước ngoài và lao động trí thức.',
    type: 'industrial',
  },
  {
    time: '7 Phút',
    place: 'Khu Công Nghiệp Mỹ Phước 3 & Đại Học Quốc Tế Miền Đông',
    desc: 'Cụm liên hợp đô thị – công nghiệp – dịch vụ hàng đầu vùng kinh tế trọng điểm phía Nam.',
    type: 'industrial',
  },
  {
    time: '8 Phút',
    place: 'Thành Phố Mới Bình Dương & TTTM Thế Giới (WTC)',
    desc: 'Trung tâm hành chính tập trung tỉnh, quảng trường ánh sáng, công viên trung tâm 75ha và chuỗi dịch vụ quốc tế.',
    type: 'metropolitan',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'hero-1',
    url: heroSlide1,
    title: 'Cổng chào & Phối cảnh Khu Đô Thị ARA',
    category: 'render',
    caption: 'Khu đô thị sinh thái xanh kiểu mẫu với cổng chào bề thế và đại lộ rực rỡ bóng cây xanh mát.',
  },
  {
    id: 'hero-2',
    url: heroSlide2,
    title: 'Dãy nhà phố thương mại hiện đại',
    category: 'render',
    caption: 'Kiến trúc nhà phố 1 trệt 2 lầu tinh tế, mặt tiền rộng thoáng, tối ưu kinh doanh và an cư.',
  },
  {
    id: 'hero-3',
    url: heroSlide3,
    title: 'Công viên sinh thái trung tâm & Đường dạo bộ',
    category: 'render',
    caption: 'Mảng xanh mát lành ôm trọn không gian sống, nơi tái tạo năng lượng cho cả gia đình.',
  },
  {
    id: 'hero-4',
    url: heroSlide4,
    title: 'Phối cảnh tổng thể từ trên cao',
    category: 'render',
    caption: 'Quy hoạch ô cờ thông thoáng 19,3 ha với mạng lưới đường nội khu 12m – 22m kết nối thuận tiện.',
  },
  {
    id: 'hero-5',
    url: heroSlide5,
    title: 'Phố thương mại sầm uất ban ngày',
    category: 'render',
    caption: 'Nơi quy tụ chuỗi cà phê, nhà hàng, cửa hàng tiện ích phục vụ cộng đồng cư dân tinh hoa.',
  },
  {
    id: 'hero-6',
    url: 'https://diaocachau.com.vn/media/photo/o42-228213.jpg',
    title: 'Chi tiết kiến trúc mặt tiền nhà hoàn thiện',
    category: 'render',
    caption: 'Thiết kế hiện đại, ban công rộng phủ cây xanh, hệ cửa nhôm kính cao cấp đón sáng tự nhiên.',
  },
  {
    id: 'hero-7',
    url: 'https://diaocachau.com.vn/media/photo/o42-243938.jpg',
    title: 'Khu vui chơi trẻ em & Thể thao ngoài trời',
    category: 'render',
    caption: 'Không gian an toàn, kích thích phát triển thể chất và tinh thần cho con trẻ.',
  },
  {
    id: 'hero-8',
    url: 'https://diaocachau.com.vn/media/photo/o42-579615.jpg',
    title: 'Trục cảnh quan xanh xuyên suốt dự án',
    category: 'render',
    caption: 'Hệ thống cây xanh phân tầng cùng thảm cỏ xanh mướt mang đến bầu không khí trong lành.',
  },
  {
    id: 'hero-9',
    url: 'https://diaocachau.com.vn/media/photo/o42-909349.jpg',
    title: 'Khu đô thị lung linh về đêm',
    category: 'render',
    caption: 'Hệ thống chiếu sáng đô thị thông minh, điện âm an toàn tuyệt đối tạo cảnh quan tráng lệ.',
  },
  {
    id: 'hero-10',
    url: 'https://diaocachau.com.vn/media/photo/o42-975151.jpg',
    title: 'Shophouse giao thương nhộn nhịp',
    category: 'render',
    caption: 'Tiềm năng khai thác thương mại không giới hạn nhờ lượng cư dân nội khu và chuyên gia lân cận.',
  },
];

export const ACTUAL_PROGRESS_PHOTOS = [
  {
    id: 'actual-1',
    url: progress1Img,
    title: 'Hạ tầng đường nhựa & vỉa hè hoàn thiện',
    desc: 'Đường nội khu đã trải nhựa bằng phẳng, vỉa hè rộng rãi trồng cây xanh bóng mát.',
  },
  {
    id: 'actual-2',
    url: progress2Img,
    title: 'Toàn cảnh đại dự án nhìn từ Flycam',
    desc: 'Khu đất bằng phẳng, quy hoạch phân khu rõ ràng, kết nối trực tiếp các trục đường lớn.',
  },
  {
    id: 'actual-3',
    url: progress3Img,
    title: 'Hệ thống ngầm hóa điện nước & trụ chiếu sáng',
    desc: 'Hạ tầng kỹ thuật điện âm và hệ thống cấp thoát nước tiêu chuẩn cao đã hoàn thành.',
  },
  {
    id: 'actual-4',
    url: progress4Img,
    title: 'Kết nối mạng lưới đường nhựa liên thông',
    desc: 'Hệ thống giao thông nội bộ kết nối thẳng ra trục chính ĐT741 và các khu dân cư hiện hữu.',
  },
  {
    id: 'actual-5',
    url: progress5Img,
    title: 'Tiến độ thi công các dãy nhà thực tế',
    desc: 'Công nhân và máy móc thi công khẩn trương đảm bảo tiến độ bàn giao đúng cam kết.',
  },
  {
    id: 'actual-6',
    url: progress6Img,
    title: 'Góc nhìn hạ tầng vùng và tiện ích bao quanh',
    desc: 'Vị trí bao bọc bởi khu dân cư sung túc, gần kề các khu công nghiệp trọng điểm.',
  },
];

export const MAP_IMAGES = {
  overviewBanner: overviewBannerImg,
  locationMap: locationMapImg,
  amenitiesMap: amenitiesMapImg,
  masterPlan: '/assets/aistudio/So____ARA_a55bd82d.jpg',
  policyBanner: 'https://diaocachau.com.vn/media/uploads/uploads/chatgpt%20image%2010_20_04%2011%20thg%207,%202026.png',
};

export const FAQ_LIST = [
  {
    q: 'Vị trí Khu Đô Thị Ara ở đâu và kết nối giao thông như thế nào?',
    a: 'Khu Đô Thị Ara tọa lạc tại mặt tiền trục giao thông huyết mạch ĐT741 và đường NE3 (lộ giới 22m), liền kề KCN VSIP 2, VSIP 2 Mở Rộng và KCN Mỹ Phước 3 thuộc khu vực phát triển năng động của TP. Hồ Chí Minh. Từ dự án chỉ mất khoảng 5 phút đến KCN VSIP 2, 8 phút đến Thành phố Mới và kết nối trực tiếp tuyến Vành Đai 4 liên kết 5 tỉnh thành vùng kinh tế trọng điểm phía Nam.',
  },
  {
    q: 'Pháp lý dự án Khu Đô Thị Ara đã hoàn thiện chưa, có sổ hồng riêng không?',
    a: 'Dự án Khu Đô Thị Ara (tên pháp lý: Khu nhà ở Bình Minh) đã hoàn thiện đầy đủ bộ hồ sơ pháp lý gồm phê duyệt quy hoạch chi tiết tỷ lệ 1/500, giấy phép xây dựng và nghiệm thu hạ tầng kỹ thuật điện âm – nước máy – đường nhựa 12m–22m. Toàn bộ sản phẩm nhà phố và shophouse được cấp sổ hồng riêng từng căn, sở hữu lâu dài theo quy định pháp luật.',
  },
  {
    q: 'Giá bán Khu Đô Thị Ara là bao nhiêu và đã bao gồm nhà hoàn thiện chưa?',
    a: 'Giá bán dự kiến tại Khu Đô Thị Ara chỉ từ 2,5 tỷ đồng/căn, đã bao gồm đất và nhà phố xây sẵn kết cấu 1 trệt 2 lầu bàn giao hoàn thiện đồng bộ mặt ngoài cùng vật liệu tiêu chuẩn cao. Khách hàng mua đợt đầu còn được hưởng tổng chiết khấu lên đến 7,5% khi thanh toán nhanh 70% và cơ hội bốc thăm trúng ô tô VinFast VF7, VF3.',
  },
  {
    q: 'Chính sách vay ngân hàng và cam kết thuê lại tại Khu Đô Thị Ara ra sao?',
    a: 'Ngân hàng đối tác Vietbank hỗ trợ cho vay lên đến 70% giá trị hợp đồng với lãi suất cố định 7,2%/năm trong 24 tháng đầu và ân hạn nợ gốc tới 36 tháng. Đặc biệt, 50 căn đầu tiên được áp dụng chính sách cam kết thuê lại 12 triệu đồng/tháng trong 24 tháng (vượt mức tiền lãi khoảng 10,5 triệu/tháng, dư dòng tiền +1,5 triệu/tháng cho căn minh họa 2,5 tỷ).',
  },
  {
    q: 'Chủ đầu tư Khu Đô Thị Ara là ai và thời gian bàn giao dự kiến khi nào?',
    a: 'Chủ đầu tư dự án Khu Đô Thị Ara là Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh. Hiện toàn bộ hạ tầng giao thông trải nhựa, điện âm 100%, cây xanh và cảnh quan đã hiện hữu thực tế tại công trường; các dãy nhà phố đang thi công khẩn trương để bàn giao theo từng phân khu dự kiến từ Quý IV/2026 đến năm 2027.',
  },
];
