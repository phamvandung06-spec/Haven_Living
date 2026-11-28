import article1Img from '../assets/images/assets/aistudio/2A2_6dabf726.png';
import parkImg from '../assets/images/regenerated_image_1794292413388.jpg';
import townhouseImg from '../assets/images/regenerated_image_1793264401316.jpg';
import constructionImg from '../assets/images/regenerated_image_1793264414471.jpg';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  highlightBox?: {
    title: string;
    content: string;
  };
}

export interface ProjectArticle {
  id: string;
  slug: string;
  tag: string;
  categoryName: string;
  date: string;
  isoDate: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
}

export const ARA_ARTICLES: ProjectArticle[] = [
  {
    id: 'ara-quy-hoach-19-3ha',
    slug: 'khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu',
    tag: '#ARA',
    categoryName: 'Quy Hoạch & Tổng Quan',
    date: '25/11/2026',
    isoDate: '2026-11-25',
    readTime: '5 phút đọc',
    title: 'Khu Đô Thị ARA 19,3ha: Dấu Ấn Quy Hoạch Xanh & 1.305 Sản Phẩm Đẳng Cấp',
    excerpt:
      'Khám phá quy hoạch bài bản 19,3ha với 1.305 căn nhà phố, shophouse hoàn thiện cùng hệ sinh thái tiện ích hiện đại tại Khu đô thị ARA.',
    image: article1Img,
    imageAlt: 'Phối cảnh đại lộ thương mại và dãy nhà phố 1 trệt 2 lầu tại Khu đô thị ARA',
    imageCaption: 'Đại lộ thương mại sầm uất với dãy nhà phố 1 trệt 2 lầu thiết kế hiện đại tại Khu đô thị ARA.',
    seoTitle: 'Khu Đô Thị ARA 19,3ha – Tổng Quan Quy Hoạch 1.305 Sản Phẩm Cao Cấp',
    seoDescription:
      'Tìm hiểu chi tiết quy mô 19,3ha, 1.305 sản phẩm nhà phố 1 trệt 2 lầu hoàn thiện, hạ tầng điện âm và pháp lý minh bạch tại Khu đô thị ARA.',
    keywords: [
      'Khu đô thị ARA',
      'Quy hoạch Khu đô thị ARA 19,3ha',
      'Nhà phố 1 trệt 2 lầu ARA',
      'Shophouse Khu đô thị ARA',
      'Bất động sản TP.HCM',
    ],
    keyTakeaways: [
      'Tổng quy mô quy hoạch 193.319,7 m² (19,3 ha) với 1.305 sản phẩm nhà phố, shophouse thương mại và nhà ở xã hội.',
      'Mật độ xây dựng tối ưu 48% – 59,5%, ưu tiên quỹ đất cho công viên sinh thái và đường nội khu rộng 12m – 22m.',
      'Bàn giao nhà phố 1 trệt 2 lầu hoàn thiện với pháp lý minh bạch, sổ hồng sở hữu lâu dài.',
    ],
    sections: [
      {
        heading: '1. Tổng quan quy mô 19,3ha và định hướng phát triển đô thị kiểu mẫu',
        paragraphs: [
          'Khu đô thị ARA (tên pháp lý: Khu nhà ở Bình Minh) được quy hoạch bài bản trên quỹ đất rộng 193.319,7 m² (tương đương 19,3 ha), cung ứng ra thị trường 1.305 sản phẩm đa dạng gồm nhà phố liền kề hoàn thiện, shophouse mặt tiền thương mại và phân khu nhà ở xã hội thấp tầng.',
          'Khác biệt với những dự án phân lô truyền thống, Khu đô thị ARA theo đuổi mô hình đô thị sinh thái hiện đại, nơi hạ tầng kỹ thuật được đầu tư đồng bộ ngay từ đầu: 100% hệ thống điện âm, nước máy tiêu chuẩn đô thị, đường trải nhựa lộ giới 12m – 22m kết hợp vỉa hè lát đá rợp bóng cây xanh.',
        ],
        bullets: [
          'Quy mô tổng thể: 19,3 ha quy hoạch bàn cờ thông thoáng, tối ưu luồng giao thông nội khu.',
          'Cơ cấu sản phẩm: 1.305 căn diện tích linh hoạt từ 60m² – 100m² (và các căn góc lên đến 120m²).',
          'Kiến trúc đồng bộ: Nhà phố 1 trệt 2 lầu thiết kế hiện đại, ban công rộng đón gió và ánh sáng tự nhiên.',
        ],
      },
      {
        heading: '2. Lợi thế vị trí giao thoa 3 trục giao thông huyết mạch',
        paragraphs: [
          'Một trong những giá trị cốt lõi tạo nên sức hút bền vững cho Khu đô thị ARA chính là khả năng siêu kết nối liên vùng. Dự án nằm gần giao điểm các tuyến giao thông chiến lược gồm ĐT741, trục Vành Đai 4 kết nối TP.HCM – Bình Dương – Đồng Nai – Long An và tuyến đường song hành đường sắt.',
          'Nhờ tọa lạc giữa khu dân cư hiện hữu sầm uất, cư dân ARA chỉ mất từ 3 đến 8 phút để tiếp cận đầy đủ hệ thống chợ Chánh Lưu, trường học các cấp, UBND, cụm khu công nghiệp VSIP 2, VSIP 2 Mở Rộng, KCN Mỹ Phước 3 cũng như Trung tâm Thành phố Mới Bình Dương và Trung tâm Thương mại Thế giới (WTC).',
        ],
        highlightBox: {
          title: 'Tâm điểm đón dòng chuyên gia & lực lượng lao động chất lượng cao',
          content:
            'Bao quanh Khu đô thị ARA là hàng loạt đại khu công nghiệp công nghệ cao quy tụ hàng chục vạn chuyên gia, kỹ sư và quản lý. Đây là nguồn cầu thực khổng lồ đảm bảo thanh khoản và khả năng khai thác cho thuê lâu dài.',
        },
      },
      {
        heading: '3. Giá trị kép: Vừa an cư bền vững, vừa khai thác thương mại sinh lời',
        paragraphs: [
          'Với mức giá chỉ từ 2,5 tỷ đồng cho một căn nhà phố 1 trệt 2 lầu bàn giao hoàn thiện, Khu đô thị ARA mở ra cơ hội hiếm có để các gia đình trẻ sở hữu bất động sản liền thổ có sổ hồng lâu dài trong một khu đô thị văn minh, an ninh.',
          'Đối với nhà đầu tư trung và dài hạn, sự hoàn thiện đồng bộ của tuyến Vành Đai 4 cùng tốc độ đô thị hóa mạnh mẽ quanh các khu công nghiệp lớn chính là bệ phóng gia tăng giá trị tài sản bền vững theo thời gian.',
        ],
      },
    ],
  },
  {
    id: 'ara-khong-gian-song-xanh',
    slug: 'khong-gian-song-xanh-va-he-tien-ich-noi-khu-khu-do-thi-ara',
    tag: '#SỐNG XANH',
    categoryName: 'Tiện Ích & Cảnh Quan',
    date: '20/11/2026',
    isoDate: '2026-11-20',
    readTime: '4 phút đọc',
    title: 'Chuẩn Sống Sinh Thái Tại Khu Đô Thị ARA: Công Viên Trung Tâm & Tiện Ích Đa Tầng',
    excerpt:
      'Mật độ xây dựng tối ưu kết hợp công viên cảnh quan, khu thể thao ngoài trời và hạ tầng điện âm mang lại không gian sống trong lành.',
    image: parkImg,
    imageAlt: 'Công viên sinh thái trung tâm với thảm hoa và khu thể thao ngoài trời tại Khu đô thị ARA',
    imageCaption: 'Hình ảnh thực tế công viên trung tâm với đường dạo bộ, vườn hoa và khu tập thể dục ngoài trời đã hoàn thiện tại dự án.',
    seoTitle: 'Tiện Ích & Không Gian Sống Xanh Tại Khu Đô Thị ARA Có Gì Nổi Bật?',
    seoDescription:
      'Khám phá công viên trung tâm, đường dạo bộ xanh mát, khu thể thao ngoài trời và chuỗi tiện ích ngoại khu 3–8 phút quanh Khu đô thị ARA.',
    keywords: [
      'Tiện ích Khu đô thị ARA',
      'Công viên Khu đô thị ARA',
      'Đô thị sinh thái ARA',
      'Không gian sống xanh TP.HCM',
      'Sống xanh Khu đô thị ARA',
    ],
    keyTakeaways: [
      'Công viên trung tâm đã hiện hữu với tiểu cảnh đa tầng, đường dạo bộ uốn lượn và sân tập thể thao ngoài trời.',
      'Toàn khu sử dụng hệ thống điện âm 100%, giúp không gian cảnh quan thoáng đãng và an toàn tuyệt đối.',
      'Thừa hưởng trọn vẹn tiện ích giáo dục, y tế, mua sắm trong bán kính 3 – 8 phút di chuyển.',
    ],
    sections: [
      {
        heading: '1. Công viên trung tâm hiện hữu – Lá phổi xanh giữa lòng khu đô thị',
        paragraphs: [
          'Tại Khu đô thị ARA, trải nghiệm sống của cư dân được đặt làm trọng tâm trong từng đường nét quy hoạch. Thay vì tối đa hóa diện tích thương phẩm, chủ đầu tư dành phần lớn quỹ đất để kiến tạo các mảng xanh phân tầng, công viên trung tâm và trục cảnh quan xuyên suốt dự án.',
          'Công viên trung tâm nổi bật với lối đi dạo lát đá uốn lượn quanh đài tiểu cảnh, thảm hoa rực rỡ sắc màu, chòi nghỉ chân thư giãn cùng cụm máy tập thể dục ngoài trời phục vụ mọi lứa tuổi từ người cao tuổi đến trẻ nhỏ.',
        ],
        bullets: [
          'Đường dạo bộ và chạy bộ buổi sáng giữa hàng cây xanh rợp bóng.',
          'Khu vận động thể chất ngoài trời lắp đặt thiết bị tập luyện miễn phí cho cư dân.',
          'Không gian sinh hoạt cộng đồng văn minh, gắn kết các gia đình trẻ.',
        ],
      },
      {
        heading: '2. Chuỗi tiện ích ngoại khu đủ đầy chỉ trong 3 – 8 phút',
        paragraphs: [
          'Sống tại Khu đô thị ARA đồng nghĩa với việc mọi nhu cầu thiết yếu hằng ngày đều nằm trong tầm tay mà không phải đánh đổi sự yên tĩnh của không gian an cư.',
        ],
        bullets: [
          '3 phút: Đến chợ Chánh Lưu, siêu thị Bách Hóa Xanh, hệ thống trường mầm non, tiểu học và THCS.',
          '4 phút: Kết nối UBND phường, trạm y tế và trung tâm văn hóa khu vực.',
          '5 – 7 phút: Liền kề KCN VSIP 2, VSIP 2 Mở Rộng, KCN Mỹ Phước 3 và Đại học Quốc tế Miền Đông.',
          '8 phút: Tiếp cận Trung tâm Hành chính Thành phố Mới, công viên trung tâm 75ha và TTTM Thế giới WTC.',
        ],
      },
      {
        heading: '3. Hạ tầng điện âm 100% nâng tầm mỹ quan và an toàn đô thị',
        paragraphs: [
          'Toàn bộ hệ thống lưới điện, cáp viễn thông và cấp thoát nước tại Khu đô thị ARA đều được ngầm hóa hiện đại. Kết hợp với hệ thống đèn chiếu sáng đô thị thông minh và lòng đường trải nhựa rộng 12m – 22m, mỗi tuyến phố tại ARA luôn gọn gàng, sạch đẹp cả ban ngày lẫn lung linh khi đêm về.',
        ],
        highlightBox: {
          title: 'Giá trị sống bền vững cho thế hệ tương lai',
          content:
            'Một môi trường sống xanh, an toàn, không khói bụi công nghiệp nhưng vẫn liền kề các trung tâm việc làm lớn là yếu tố giúp bất động sản tại Khu đô thị ARA luôn giữ tỷ lệ lấp đầy dân cư cao.',
        },
      },
    ],
  },
  {
    id: 'ara-bai-toan-dong-tien-2-5-ty',
    slug: 'bai-toan-dong-tien-so-huu-nha-pho-ara-2-5-ty-lai-suat-7-2',
    tag: '#THỊ TRƯỜNG',
    categoryName: 'Tài Chính & Đầu Tư',
    date: '14/11/2026',
    isoDate: '2026-11-14',
    readTime: '6 phút đọc',
    title: 'Bài Toán Tài Chính Sở Hữu Nhà Phố ARA 2,5 Tỷ Với Gói Lãi Suất 7,2%/Năm',
    excerpt:
      'Phân tích đòn bẩy tài chính 70%, cố định lãi suất 7,2%/năm trong 2 năm cùng chính sách cam kết thuê lại 10–15 triệu/tháng cho nhà đầu tư.',
    image: townhouseImg,
    imageAlt: 'Nhà phố 1 trệt 2 lầu hoàn thiện thực tế tại Khu đô thị ARA giá 2,5 tỷ đồng',
    imageCaption: 'Mẫu nhà phố 1 trệt 2 lầu bàn giao hoàn thiện tại Khu đô thị ARA với mức giá chỉ từ 2,5 tỷ đồng.',
    seoTitle: 'Chính Sách Bán Hàng & Bài Toán Dòng Tiền Nhà Phố Khu Đô Thị ARA 2,5 Tỷ',
    seoDescription:
      'Phân tích chi tiết phương án vay 70%, lãi suất cố định 7,2%/năm trong 2 năm, chiết khấu 5–10% và cam kết thuê lại khi mua nhà phố Khu đô thị ARA.',
    keywords: [
      'Giá bán Khu đô thị ARA',
      'Chính sách bán hàng Khu đô thị ARA',
      'Mua nhà phố 2,5 tỷ lãi suất 7,2%',
      'Cam kết thuê lại Khu đô thị ARA',
      'Đầu tư nhà phố ARA',
    ],
    keyTakeaways: [
      'Căn nhà phố 1 trệt 2 lầu hoàn thiện giá tham chiếu 2,5 tỷ đồng — vốn tự có ban đầu chỉ từ 30% (~750 triệu đồng).',
      'Gói hỗ trợ tài chính cố định lãi suất 7,2%/năm trong 2 năm đầu tiên và ân hạn nợ gốc trong 36 tháng, thời hạn vay lên đến 20 – 25 năm.',
      'Chính sách chiết khấu 5% – 10% kết hợp cam kết thuê lại 2 năm (10 – 15 triệu/tháng) giúp tối ưu dòng tiền ngay khi nhận nhà.',
    ],
    sections: [
      {
        heading: '1. Vốn ban đầu nhẹ nhàng với đòn bẩy ngân hàng lên đến 70%',
        paragraphs: [
          'Trong bối cảnh giá căn hộ chung cư trung tâm liên tục thiết lập mặt bằng mới, việc sở hữu một căn nhà phố liền thổ 1 trệt 2 lầu hoàn thiện với mức giá khoảng 2,5 tỷ đồng tại Khu đô thị ARA đang là điểm sáng hiếm hoi trên thị trường.',
          'Với sự đồng hành của các ngân hàng đối tác chiến lược, khách hàng được hỗ trợ vay tối đa 70% giá trị hợp đồng (tương đương 1,75 tỷ đồng trên căn nhà 2,5 tỷ đồng), thời hạn vay linh hoạt từ 20 đến 25 năm. Như vậy, chỉ với nguồn vốn tự có ban đầu khoảng 750 triệu đồng, gia đình trẻ hoặc nhà đầu tư đã có thể nắm chắc quyền sở hữu tài sản liền thổ.',
        ],
        bullets: [
          'Giá trị tham chiếu: 2,5 tỷ đồng / căn nhà phố 1 trệt 2 lầu hoàn thiện.',
          'Vốn tự có 30%: 750 triệu đồng (chưa trừ ưu đãi chiết khấu 5% – 10%).',
          'Khoản vay ngân hàng 70%: 1,75 tỷ đồng, thủ tục thẩm định nhanh gọn trong 48 giờ.',
        ],
      },
      {
        heading: '2. Ưu đãi lãi suất cố định 7,2%/năm và ân hạn nợ gốc 36 tháng: Xóa tan áp lực tài chính',
        paragraphs: [
          'Điểm cộng lớn nhất trong chính sách bán hàng Khu đô thị ARA là gói hỗ trợ lãi suất cố định 7,2%/năm xuyên suốt 24 tháng đầu tiên kết hợp ân hạn nợ gốc trong 36 tháng. Nhờ không phải trả gốc trong suốt 3 năm đầu, chi phí trả lãi cho khoản vay 1,75 tỷ đồng chỉ là 10,5 triệu đồng/tháng — cực kỳ nhẹ nhàng và dễ hoạch định dòng tiền.',
          'Từ tháng thứ 37 trở đi, khi kết thúc giai đoạn ân hạn gốc 36 tháng, khách hàng mới bắt đầu trả gốc đều theo số tháng còn lại của kỳ hạn vay cùng tiền lãi tính trên dư nợ giảm dần.',
        ],
        highlightBox: {
          title: 'Dòng tiền cho thuê vượt cả tiền lãi vay trong 2 năm đầu',
          content:
            'Với tiền lãi 10,5 triệu đồng/tháng (ân hạn gốc 0 đ) và chính sách chủ đầu tư cam kết thuê lại 12 triệu đồng/tháng trong 2 năm đầu, nhà đầu tư không chỉ không phải bù thêm tiền mà còn dư dòng tiền thụ động khoảng 1,5 triệu đồng/tháng!',
        },
      },
      {
        heading: '3. Đặc quyền chiết khấu 5% – 10% cho khách hàng thanh toán sớm',
        paragraphs: [
          'Đối với khách hàng có sẵn nguồn tài chính nhàn rỗi và lựa chọn phương thức thanh toán nhanh, Khu đô thị ARA áp dụng mức chiết khấu trực tiếp hấp dẫn từ 5% đến 10% trên giá trị hợp đồng. Mức tiết kiệm ngay lập tức từ 125 triệu đến 250 triệu đồng giúp gia tăng biên độ an toàn và tỷ suất lợi nhuận ngay tại thời điểm xuống tiền.',
          'Đặc biệt, 200 khách hàng ký HĐMB đầu tiên còn được tham gia chương trình tri ân bốc thăm "Mua Được Nhà – Đón Lộc ARA" với cơ cấu 100 giải thưởng tổng trị giá 2,394 tỷ đồng (Giải Đặc Biệt là ô tô VinFast VF7). Quý khách vui lòng liên hệ Hotline hoặc Zalo 0972.114.877 để nhận bảng tính lịch trả nợ chi tiết theo từng mã căn.',
        ],
      },
    ],
  },
  {
    id: 'ara-tien-do-phap-ly-so-hong',
    slug: 'cap-nhat-tien-do-xay-dung-va-phap-ly-so-hong-khu-do-thi-ara',
    tag: '#TIẾN ĐỘ',
    categoryName: 'Tiến Độ & Pháp Lý',
    date: '08/11/2026',
    isoDate: '2026-11-08',
    readTime: '4 phút đọc',
    title: 'Cập Nhật Tiến Độ Thi Công Thực Tế & Pháp Lý Sổ Hồng Lâu Dài Tại ARA',
    excerpt:
      'Hạ tầng điện âm, đường nhựa 12m–22m hoàn thiện 100% cùng tiến độ thi công khẩn trương các dãy nhà phố 1 trệt 2 lầu bảo chứng niềm tin.',
    image: constructionImg,
    imageAlt: 'Tiến độ thi công thực tế công trường xây dựng nhà phố và hạ tầng Khu đô thị ARA',
    imageCaption: 'Không khí thi công nhộn nhịp trên công trường Khu đô thị ARA với hạ tầng đường nhựa và công viên đã hoàn thiện đồng bộ.',
    seoTitle: 'Tiến Độ Xây Dựng Thực Tế & Pháp Lý Sổ Hồng Khu Đô Thị ARA Mới Nhất',
    seoDescription:
      'Cập nhật hình ảnh công trường thực tế, hạ tầng điện âm nước máy 100%, tiến độ xây dựng nhà phố và pháp lý sổ hồng sở hữu lâu dài tại Khu đô thị ARA.',
    keywords: [
      'Tiến độ Khu đô thị ARA',
      'Pháp lý Khu đô thị ARA',
      'Sổ hồng Khu đô thị ARA',
      'Hình ảnh thực tế Khu đô thị ARA',
      'Khu nhà ở Bình Minh',
    ],
    keyTakeaways: [
      'Hạ tầng kỹ thuật toàn khu gồm đường trải nhựa 12m – 22m, vỉa hè lát đá, cây xanh, điện âm và đèn chiếu sáng đã hoàn thiện 100%.',
      'Các dãy nhà phố 1 trệt 2 lầu đang được đẩy nhanh tiến độ thi công phần thô và hoàn thiện mặt ngoài đúng cam kết.',
      'Pháp lý hoàn chỉnh, minh bạch, bảo chứng quyền sở hữu lâu dài với sổ hồng riêng từng căn.',
    ],
    sections: [
      {
        heading: '1. Hạ tầng kỹ thuật và cảnh quan đã hiện hữu 100%',
        paragraphs: [
          'Khác với nhiều dự án bán trên giấy, khách hàng khi trực tiếp tham quan thực tế Khu đô thị ARA đều ấn tượng bởi diện mạo khang trang đã hình thành rõ nét. Toàn bộ hệ thống đường nội khu lộ giới từ 12m đến 22m đã được thảm nhựa bằng phẳng, bó vỉa chỉnh chu và kết nối thẳng ra các trục đường giao thông huyết mạch bên ngoài.',
          'Hệ thống điện âm, ống cấp thoát nước tiêu chuẩn đô thị, trụ chiếu sáng năng lượng và mảng xanh công viên trung tâm đều đã hoàn thiện đồng bộ, tạo nên diện mạo của một khu đô thị văn minh sẵn sàng đón cư dân vào sinh sống.',
        ],
        bullets: [
          '100% trục đường nội khu đã trải nhựa và thông xe kết nối khu dân cư hiện hữu.',
          'Công viên trung tâm đã phủ xanh hoàn chỉnh với vườn hoa, đường dạo bộ và khu thể thao.',
          'Nhà mẫu và các dãy nhà phố góc đầu tiên đã hoàn thiện mặt ngoài sắc nét.',
        ],
      },
      {
        heading: '2. Nhịp độ thi công khẩn trương đảm bảo cam kết bàn giao',
        paragraphs: [
          'Ghi nhận tại công trường Khu đô thị ARA, đội ngũ kỹ sư, công nhân cùng hệ thống xe bơm bê tông và thiết bị cơ giới đang hoạt động liên tục để đẩy nhanh tiến độ các block nhà phố 1 trệt 2 lầu. Từng hạng mục kết cấu móng, cột, sàn và hoàn thiện mặt tiền đều được giám sát chất lượng nghiêm ngặt.',
          'Việc thi công thực tế song song với quá trình mở bán khẳng định năng lực tài chính vững vàng và uy tín của chủ đầu tư Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh.',
        ],
      },
      {
        heading: '3. Pháp lý chuẩn chỉnh – Sổ hồng riêng sở hữu lâu dài',
        paragraphs: [
          'Trong giai đoạn thị trường đề cao yếu tố an toàn, pháp lý minh bạch chính là "tấm khiên" vững chắc nhất bảo vệ tài sản của khách hàng. Khu đô thị ARA đã hoàn thiện đầy đủ hồ sơ pháp lý theo quy định của cơ quan nhà nước có thẩm quyền, đảm bảo đủ điều kiện giao dịch và cấp sổ hồng riêng sở hữu lâu dài.',
          'Để trực tiếp kiểm chứng hạ tầng thực tế và xem bộ hồ sơ pháp lý gốc, quý khách có thể đăng ký xe đưa đón tham quan dự án miễn phí mỗi ngày qua Hotline hoặc Zalo 0972.114.877.',
        ],
        highlightBox: {
          title: 'Tham quan thực tế miễn phí mỗi ngày',
          content:
            'Ban quản lý dự án hỗ trợ xe đưa đón tận nơi và chuyên viên đồng hành phân tích thực địa từng phân khu, giúp quý khách hoàn toàn an tâm trước khi quyết định đầu tư.',
        },
      },
    ],
  },
];

export function getArticleBySlug(slug: string): ProjectArticle | undefined {
  return ARA_ARTICLES.find((article) => article.slug === slug);
}
