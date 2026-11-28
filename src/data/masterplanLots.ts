export type LotCategory = 'shophouse' | 'park-townhouse' | 'townhouse' | 'social-housing' | 'amenity';

export interface LotUnit {
  code: string;
  area: string;
  dimensions: string;
  direction: string;
  price: string;
  status: 'available' | 'priority' | 'reserved';
  note?: string;
}

export interface MasterplanHotspot {
  id: string;
  code: string;
  name: string;
  category: LotCategory;
  categoryLabel: string;
  x: number; // percentage on masterplan image (0-100)
  y: number; // percentage on masterplan image (0-100)
  roadWidth: string;
  structure: string;
  priceRange: string;
  statusLabel: string;
  summary: string;
  highlights: string[];
  lots: LotUnit[];
}

export const MASTERPLAN_CATEGORIES: {
  id: 'all' | LotCategory;
  label: string;
  dotColor: string;
}[] = [
  { id: 'all', label: 'Tất cả vị trí', dotColor: 'bg-[#D6B56A]' },
  { id: 'shophouse', label: 'Shophouse Đại Lộ', dotColor: 'bg-[#E5B85C]' },
  { id: 'park-townhouse', label: 'Nhà Phố View Công Viên', dotColor: 'bg-emerald-400' },
  { id: 'townhouse', label: 'Nhà Phố 1 Trệt 2 Lầu', dotColor: 'bg-[#FAF6EE]' },
  { id: 'social-housing', label: 'Nhà Ở Xã Hội', dotColor: 'bg-amber-400' },
  { id: 'amenity', label: 'Tiện Ích Nội Khu', dotColor: 'bg-sky-400' },
];

export const MASTERPLAN_HOTSPOTS: MasterplanHotspot[] = [
  {
    id: 'sh-01',
    code: 'SH-01',
    name: 'Shophouse Đại Lộ Thương Mại 22m (Dãy Tây)',
    category: 'shophouse',
    categoryLabel: 'Shophouse Đại Lộ',
    x: 62,
    y: 36,
    roadWidth: 'Đại lộ nhựa 22m · vỉa hè 5m',
    structure: '1 Trệt 2 Lầu hoàn thiện mặt ngoài',
    priceRange: 'Từ 2,95 Tỷ đồng',
    statusLabel: 'Giỏ hàng ưu tiên · 50 căn đầu',
    summary:
      'Trục xương sống thương mại sầm uất nhất Khu Đô Thị ARA, kết nối thẳng từ cổng chính vào công viên trung tâm, lý tưởng mở showroom, café, văn phòng và cho thuê.',
    highlights: [
      'Mặt tiền đại lộ 22m rộng nhất dự án, lưu lượng giao thương cao',
      'Áp dụng cam kết thuê lại 12 triệu/tháng trong 24 tháng đầu',
      'Hỗ trợ vay Vietbank 70%, lãi suất 7,2%/năm, ân hạn gốc 36 tháng',
    ],
    lots: [
      { code: 'SH-01.02', area: '90 m²', dimensions: '5m × 18m', direction: 'Đông Bắc', price: '2,95 Tỷ', status: 'priority', note: 'Gần trục chính' },
      { code: 'SH-01.06', area: '90 m²', dimensions: '5m × 18m', direction: 'Đông Bắc', price: '2,98 Tỷ', status: 'available' },
      { code: 'SH-01.10', area: '108 m²', dimensions: '6m × 18m', direction: 'Đông Bắc – Đông Nam', price: '3,45 Tỷ', status: 'priority', note: 'Căn góc 2 mặt tiền' },
      { code: 'SH-01.15', area: '90 m²', dimensions: '5m × 18m', direction: 'Đông Bắc', price: '2,95 Tỷ', status: 'available' },
    ],
  },
  {
    id: 'sh-02',
    code: 'SH-02',
    name: 'Shophouse Đại Lộ Thương Mại 22m (Dãy Đông)',
    category: 'shophouse',
    categoryLabel: 'Shophouse Đại Lộ',
    x: 72,
    y: 38,
    roadWidth: 'Đại lộ nhựa 22m · điện âm 100%',
    structure: '1 Trệt 2 Lầu hoàn thiện',
    priceRange: 'Từ 2,95 Tỷ đồng',
    statusLabel: 'Đang mở bán đợt 1',
    summary:
      'Đối diện dãy SH-01 trên trục đại lộ trung tâm, kết nối nhanh đến khu trường mầm non và phân khu Đông Bắc, thuận lợi kinh doanh đa ngành nghề.',
    highlights: [
      'Hướng Tây Nam đón nắng ấm, mặt tiền thoáng rộng dễ nhận diện thương hiệu',
      'Liền kề cụm trường học nội khu và tuyến lưu thông ra ĐT741',
      'Chiết khấu thanh toán nhanh lên đến 7,5% tổng giá trị',
    ],
    lots: [
      { code: 'SH-02.03', area: '85 m²', dimensions: '5m × 17m', direction: 'Tây Nam', price: '2,95 Tỷ', status: 'available' },
      { code: 'SH-02.08', area: '90 m²', dimensions: '5m × 18m', direction: 'Tây Nam', price: '3,05 Tỷ', status: 'priority', note: 'Đối diện nút giao' },
      { code: 'SH-02.12', area: '112 m²', dimensions: '6,2m × 18m', direction: 'Tây Nam – Đông Nam', price: '3,55 Tỷ', status: 'available', note: 'Căn góc ngã tư' },
    ],
  },
  {
    id: 'sh-03',
    code: 'SH-03',
    name: 'Shophouse Cửa Ngõ Phía Nam',
    category: 'shophouse',
    categoryLabel: 'Shophouse Đại Lộ',
    x: 74,
    y: 69,
    roadWidth: 'Đường chính 18m – 22m',
    structure: '1 Trệt 2 Lầu hoàn thiện',
    priceRange: 'Từ 2,85 Tỷ đồng',
    statusLabel: 'Đang mở bán đợt 1',
    summary:
      'Vị trí đón đầu toàn bộ lưu lượng cư dân ra vào phân khu phía Nam và khu giáo dục, tối ưu hiệu suất khai thác mặt bằng tầng trệt.',
    highlights: [
      'Cách khu trường mầm non và bãi đỗ xe tập trung chỉ 1 phút đi bộ',
      'Tặng 1 mã bốc thăm chương trình Mua Được Nhà – Đón Lộc ARA (Giải Đặc Biệt VinFast VF7)',
      'Sổ hồng riêng từng căn, sở hữu lâu dài',
    ],
    lots: [
      { code: 'SH-03.01', area: '105 m²', dimensions: '6m × 17,5m', direction: 'Đông Nam', price: '3,35 Tỷ', status: 'priority', note: 'Căn góc cửa ngõ' },
      { code: 'SH-03.05', area: '85 m²', dimensions: '5m × 17m', direction: 'Đông Bắc', price: '2,85 Tỷ', status: 'available' },
      { code: 'SH-03.09', area: '85 m²', dimensions: '5m × 17m', direction: 'Đông Bắc', price: '2,88 Tỷ', status: 'available' },
    ],
  },
  {
    id: 'lk-01',
    code: 'LK-01',
    name: 'Nhà Phố View Công Viên Bình Minh (Dãy Đông)',
    category: 'park-townhouse',
    categoryLabel: 'Nhà Phố View Công Viên',
    x: 51,
    y: 31,
    roadWidth: 'Đường nội khu 15m rợp bóng cây',
    structure: '1 Trệt 2 Lầu hoàn thiện',
    priceRange: 'Từ 2,65 Tỷ đồng',
    statusLabel: 'Sản phẩm khan hiếm',
    summary:
      'Tầm nhìn trực diện ra mảng xanh và quảng trường tiểu cảnh Công Viên Bình Minh, tận hưởng bầu không khí trong lành ngay trước hiên nhà.',
    highlights: [
      'Bước chân ra là công viên trung tâm, đường dạo bộ và khu tập thể thao',
      'Môi trường sống yên tĩnh, an ninh, phù hợp gia đình đa thế hệ',
      'Hưởng trọn gói ưu đãi ân hạn gốc 36 tháng & lãi suất 7,2%/năm',
    ],
    lots: [
      { code: 'LK-01.04', area: '75 m²', dimensions: '5m × 15m', direction: 'Tây Nam', price: '2,65 Tỷ', status: 'priority', note: 'Trực diện công viên' },
      { code: 'LK-01.08', area: '75 m²', dimensions: '5m × 15m', direction: 'Tây Nam', price: '2,68 Tỷ', status: 'available' },
      { code: 'LK-01.14', area: '95 m²', dimensions: '6m × 15,8m', direction: 'Tây Nam – Đông Nam', price: '3,10 Tỷ', status: 'priority', note: 'Góc view công viên' },
    ],
  },
  {
    id: 'lk-02',
    code: 'LK-02',
    name: 'Nhà Phố Đối Diện Công Viên Trung Tâm',
    category: 'park-townhouse',
    categoryLabel: 'Nhà Phố View Công Viên',
    x: 48,
    y: 44,
    roadWidth: 'Đường nội khu 15m · vỉa hè lát đá',
    structure: '1 Trệt 2 Lầu hoàn thiện',
    priceRange: 'Từ 2,60 Tỷ đồng',
    statusLabel: 'Giỏ hàng ưu tiên',
    summary:
      'Dãy nhà phố nằm ngay trục ngang sát Công Viên Bình Minh, kết nối đồng thời trục đại lộ thương mại 22m chỉ trong vài bước chân.',
    highlights: [
      'Vị trí lõi trung tâm dự án, thanh khoản mua bán & cho thuê cao nhất',
      'Thiết kế ban công rộng thoáng, đón gió mát từ công viên suốt cả ngày',
      'Cam kết thuê lại 12 triệu/tháng trong 2 năm đầu tiên',
    ],
    lots: [
      { code: 'LK-02.02', area: '75 m²', dimensions: '5m × 15m', direction: 'Đông Bắc', price: '2,60 Tỷ', status: 'available' },
      { code: 'LK-02.07', area: '80 m²', dimensions: '5m × 16m', direction: 'Đông Bắc', price: '2,68 Tỷ', status: 'priority', note: 'Đối diện đài phun nước' },
      { code: 'LK-02.11', area: '80 m²', dimensions: '5m × 16m', direction: 'Tây Nam', price: '2,62 Tỷ', status: 'available' },
    ],
  },
  {
    id: 'lk-03',
    code: 'LK-03',
    name: 'Nhà Phố Liền Kề Trung Tâm – Block A',
    category: 'townhouse',
    categoryLabel: 'Nhà Phố 1 Trệt 2 Lầu',
    x: 47,
    y: 54,
    roadWidth: 'Đường nhựa 13m · điện âm, nước máy',
    structure: '1 Trệt 2 Lầu hoàn thiện',
    priceRange: 'Từ 2,50 Tỷ đồng',
    statusLabel: 'Đang mở bán đợt 1',
    summary:
      'Phân khu nhà phố tiêu chuẩn có mức giá tối ưu nhất dự án — chỉ từ 2,5 tỷ đồng sở hữu ngay nhà 1 trệt 2 lầu hoàn thiện giữa lõi đô thị.',
    highlights: [
      'Mức giá chỉ từ 2,5 tỷ đồng — vốn tự có từ 20% – 30% đã sở hữu ngay',
      'Quy hoạch ô cờ thông thoáng, xe hơi tránh nhau thoải mái',
      'Thuận tiện di chuyển cả 2 hướng ra công viên và khu thể thao hồ bơi',
    ],
    lots: [
      { code: 'LK-03.03', area: '70 m²', dimensions: '5m × 14m', direction: 'Đông Nam', price: '2,50 Tỷ', status: 'priority', note: 'Mức giá tốt nhất' },
      { code: 'LK-03.09', area: '75 m²', dimensions: '5m × 15m', direction: 'Đông Nam', price: '2,55 Tỷ', status: 'available' },
      { code: 'LK-03.16', area: '75 m²', dimensions: '5m × 15m', direction: 'Tây Bắc', price: '2,52 Tỷ', status: 'available' },
    ],
  },
  {
    id: 'lk-04',
    code: 'LK-04',
    name: 'Nhà Phố Liền Kề Trung Tâm – Block B',
    category: 'townhouse',
    categoryLabel: 'Nhà Phố 1 Trệt 2 Lầu',
    x: 51,
    y: 64,
    roadWidth: 'Đường nhựa 13m · vỉa hè cây xanh',
    structure: '1 Trệt 2 Lầu hoàn thiện',
    priceRange: 'Từ 2,50 Tỷ đồng',
    statusLabel: 'Đang mở bán đợt 1',
    summary:
      'Liền kề mảng rừng cây xanh sinh thái phía Nam, mang lại vi khí hậu mát mẻ và không gian sống yên bình cho các gia đình trẻ.',
    highlights: [
      'Gần mảng cây xanh sinh thái rộng lớn phía Nam dự án',
      '3 phút đi bộ đến hồ bơi, sân Pickleball và khu thể thao cộng đồng',
      'Áp dụng đầy đủ chiết khấu đến 7,5% và bốc thăm trúng VinFast VF7',
    ],
    lots: [
      { code: 'LK-04.05', area: '70 m²', dimensions: '5m × 14m', direction: 'Đông Nam', price: '2,50 Tỷ', status: 'available' },
      { code: 'LK-04.11', area: '75 m²', dimensions: '5m × 15m', direction: 'Đông Nam', price: '2,56 Tỷ', status: 'available' },
      { code: 'LK-04.18', area: '92 m²', dimensions: '6m × 15,3m', direction: 'Đông Nam – Đông Bắc', price: '2,95 Tỷ', status: 'priority', note: 'Căn góc thoáng 2 mặt' },
    ],
  },
  {
    id: 'lk-05',
    code: 'LK-05',
    name: 'Nhà Phố Sinh Thái Phía Tây',
    category: 'townhouse',
    categoryLabel: 'Nhà Phố 1 Trệt 2 Lầu',
    x: 29,
    y: 54,
    roadWidth: 'Đường nhựa 14m kết nối khu thể thao',
    structure: '1 Trệt 2 Lầu hoàn thiện',
    priceRange: 'Từ 2,50 Tỷ đồng',
    statusLabel: 'Đang mở bán đợt 1',
    summary:
      'Dãy nhà phố sở hữu tầm nhìn mở rộng về phía mảng xanh sinh thái và liền kề cụm hồ bơi – sân thể thao nội khu.',
    highlights: [
      'Kề cận hồ bơi, sân bóng mini và khu thể thao ngoài trời',
      'Không khí thoáng đãng, mật độ giao thông êm ái, lý tưởng để an cư',
      'Đã hoàn thiện hạ tầng đường nhựa, vỉa hè và chiếu sáng đô thị',
    ],
    lots: [
      { code: 'LK-05.02', area: '72 m²', dimensions: '4,8m × 15m', direction: 'Đông Nam', price: '2,50 Tỷ', status: 'available' },
      { code: 'LK-05.08', area: '75 m²', dimensions: '5m × 15m', direction: 'Đông Nam', price: '2,55 Tỷ', status: 'available' },
      { code: 'LK-05.14', area: '80 m²', dimensions: '5m × 16m', direction: 'Tây Bắc', price: '2,58 Tỷ', status: 'priority', note: 'Gần cụm tiện ích thể thao' },
    ],
  },
  {
    id: 'lk-06',
    code: 'LK-06',
    name: 'Nhà Phố Phân Khu Tây Bắc',
    category: 'townhouse',
    categoryLabel: 'Nhà Phố 1 Trệt 2 Lầu',
    x: 35,
    y: 18,
    roadWidth: 'Đường nhựa 12m – 15m',
    structure: '1 Trệt 2 Lầu hoàn thiện',
    priceRange: 'Từ 2,50 Tỷ đồng',
    statusLabel: 'Đang mở bán đợt 1',
    summary:
      'Phân khu an cư yên tĩnh bậc nhất ở phía Bắc dự án, kết nối trực tiếp trục công viên trung tâm và tuyến giao thông mở rộng về phía Bắc.',
    highlights: [
      'Quỹ đất bằng phẳng, quy hoạch đồng bộ nhiều block liền kề khang trang',
      'Tỷ lệ sinh lời tốt nhờ đón đầu kết nối khu dân cư và VSIP 2 Mở Rộng',
      'Thanh toán chuẩn linh hoạt 20 đợt theo tiến độ xây dựng',
    ],
    lots: [
      { code: 'LK-06.04', area: '68 m²', dimensions: '4,5m × 15m', direction: 'Đông', price: '2,50 Tỷ', status: 'available' },
      { code: 'LK-06.10', area: '75 m²', dimensions: '5m × 15m', direction: 'Đông', price: '2,55 Tỷ', status: 'available' },
      { code: 'LK-06.15', area: '80 m²', dimensions: '5m × 16m', direction: 'Nam', price: '2,60 Tỷ', status: 'available' },
    ],
  },
  {
    id: 'lk-07',
    code: 'LK-07',
    name: 'Nhà Phố Phân Khu Đông Bắc',
    category: 'townhouse',
    categoryLabel: 'Nhà Phố 1 Trệt 2 Lầu',
    x: 80,
    y: 26,
    roadWidth: 'Đường nhựa 13m – 16m',
    structure: '1 Trệt 2 Lầu hoàn thiện',
    priceRange: 'Từ 2,55 Tỷ đồng',
    statusLabel: 'Đang mở bán đợt 1',
    summary:
      'Nằm ngay cửa ngõ phía Đông gần tuyến đường kết nối thẳng ra ĐT741 và cụm trường học nội khu, rất thuận tiện cho gia đình có con nhỏ.',
    highlights: [
      'Di chuyển nhanh ra trục ĐT741 chỉ trong 1 phút',
      'Gần trường mầm non và chuỗi shophouse đại lộ 22m',
      'Thiết kế hiện đại 3 phòng ngủ, sân đỗ ô tô và ban công cây xanh',
    ],
    lots: [
      { code: 'LK-07.03', area: '75 m²', dimensions: '5m × 15m', direction: 'Nam', price: '2,55 Tỷ', status: 'available' },
      { code: 'LK-07.09', area: '80 m²', dimensions: '5m × 16m', direction: 'Nam', price: '2,62 Tỷ', status: 'priority', note: 'Gần đại lộ 22m' },
      { code: 'LK-07.12', area: '75 m²', dimensions: '5m × 15m', direction: 'Bắc', price: '2,55 Tỷ', status: 'available' },
    ],
  },
  {
    id: 'noxh-01',
    code: 'NOXH',
    name: 'Phân Khu Nhà Ở Xã Hội Thấp Tầng (310 Căn)',
    category: 'social-housing',
    categoryLabel: 'Nhà Ở Xã Hội',
    x: 15,
    y: 58,
    roadWidth: 'Đường nội khu 12m – 14m',
    structure: 'Nhà ở xã hội thấp tầng đồng bộ',
    priceRange: 'Liên hệ nhận chính sách ưu đãi',
    statusLabel: 'Quỹ căn 310 sản phẩm',
    summary:
      'Phân khu nhà ở xã hội thấp tầng được quy hoạch khang trang, thừa hưởng trọn vẹn công viên, hồ bơi và khu thể thao của toàn Khu Đô Thị ARA.',
    highlights: [
      'Liền kề khu thể thao, sân bóng mini và hồ bơi nội khu',
      'Hạ tầng điện âm, đường nhựa, cây xanh đồng bộ chuẩn đô thị',
      'Hỗ trợ tư vấn hồ sơ và thủ tục đăng ký minh bạch, nhanh chóng',
    ],
    lots: [
      { code: 'NOXH-A.02', area: '60 m²', dimensions: '4m × 15m', direction: 'Đông Nam', price: 'Theo chính sách NOXH', status: 'available' },
      { code: 'NOXH-A.08', area: '65 m²', dimensions: '4,3m × 15m', direction: 'Đông Nam', price: 'Theo chính sách NOXH', status: 'available' },
    ],
  },
  {
    id: 'cv-01',
    code: 'CV-01',
    name: 'Công Viên Trung Tâm Bình Minh',
    category: 'amenity',
    categoryLabel: 'Tiện Ích Nội Khu',
    x: 45,
    y: 36,
    roadWidth: 'Bao quanh bởi đường cảnh quan 15m',
    structure: 'Công viên sinh thái · Đài tiểu cảnh · Gym ngoài trời',
    priceRange: 'Tiện ích đã hoàn thiện 100%',
    statusLabel: 'Đã hiện hữu thực tế',
    summary:
      'Trái tim xanh của Khu Đô Thị ARA với lối dạo bộ lát đá uốn lượn, thảm hoa bốn mùa, chòi nghỉ thư giãn và hệ thống máy tập thể dục ngoài trời.',
    highlights: [
      'Đã hoàn thiện 100% cảnh quan cây xanh, hoa kiểng và thiết bị thể thao',
      'Không gian giao lưu cộng đồng, vui chơi an toàn cho trẻ nhỏ mỗi chiều',
      'Nâng tầm giá trị cho toàn bộ các dãy nhà phố LK-01, LK-02 và SH-01',
    ],
    lots: [],
  },
  {
    id: 'th-01',
    code: 'GD-01',
    name: 'Trường Mầm Non & Tiện Ích Giáo Dục Nội Khu',
    category: 'amenity',
    categoryLabel: 'Tiện Ích Nội Khu',
    x: 88,
    y: 51,
    roadWidth: 'Mặt tiền trục Đông Nam 18m',
    structure: 'Trường mầm non chuẩn xanh · Sân chơi ngoài trời',
    priceRange: 'Tiện ích nội khu quy hoạch đồng bộ',
    statusLabel: 'Quy hoạch chuẩn 1/500',
    summary:
      'Tổ hợp giáo dục mầm non thiết kế mái xanh hiện đại cùng sân chơi an toàn ngay trong khuôn viên dự án, giúp phụ huynh an tâm đưa đón con chỉ mất 2 phút.',
    highlights: [
      'Kiến trúc xanh thân thiện môi trường, tràn ngập ánh sáng tự nhiên',
      'Liền kề hệ thống trường tiểu học & THCS công lập trong bán kính 3 phút',
      'Tạo nhịp sống văn minh, bền vững cho cộng đồng 1.305 hộ cư dân',
    ],
    lots: [],
  },
  {
    id: 'tt-01',
    code: 'TT-01',
    name: 'Tổ Hợp Hồ Bơi & Khu Thể Thao Đa Năng',
    category: 'amenity',
    categoryLabel: 'Tiện Ích Nội Khu',
    x: 21,
    y: 85,
    roadWidth: 'Kết nối trục sinh thái phía Tây Nam',
    structure: 'Hồ bơi tràn bờ · Sân Pickleball · Sân bóng mini',
    priceRange: 'Tiện ích chăm sóc sức khỏe cư dân',
    statusLabel: 'Quy hoạch chuẩn 1/500',
    summary:
      'Không gian rèn luyện thể chất chuẩn resort ngay trong khu đô thị gồm hồ bơi hiện đại, cụm sân thể thao Pickleball/Tennis và sân bóng đá mini ngoài trời.',
    highlights: [
      'Đáp ứng trọn vẹn nhu cầu rèn luyện sức khỏe cho mọi lứa tuổi cư dân',
      'Bao bọc bởi mảng cây xanh sinh thái trong lành, thoáng mát quanh năm',
      'Gia tăng sức hút cho thuê đối với các chuyên gia làm việc tại VSIP 2',
    ],
    lots: [],
  },
];
