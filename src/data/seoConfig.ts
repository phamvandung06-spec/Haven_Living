import { FAQ_LIST, PROJECT_DETAILS } from './projectData';
import type { ProjectArticle } from './articlesData';

export const SITE_URL = 'https://www.khudothiara.com.vn';
export const SITE_NAME = 'Khu Đô Thị ARA Bình Minh';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/aistudio/_nh___i_di_n_web_fa707f2d.png`;
export const SITE_LOGO_URL = `${SITE_URL}/images/logo-khu-do-thi-ara.webp`;
export const SITE_LAST_UPDATED = '2026-11-30';

export const ADVISOR_PROFILE = {
  name: 'Phạm Văn Dũng',
  role: 'Phó Phòng Kinh Doanh – Tư vấn dự án Khu Đô Thị ARA Bình Minh',
  agency: 'Địa ốc Á Châu (Đơn vị phân phối & tư vấn dự án)',
  experience: '5 năm kinh nghiệm tư vấn bất động sản Bình Dương & vùng ven TP.HCM',
  servedClients: '230+ khách hàng đồng hành',
  projectsDistributed: '15 dự án đã phân phối cùng Địa ốc Á Châu',
  hotline: PROJECT_DETAILS.hotline,
  hotlineDisplay: PROJECT_DETAILS.hotlineDisplay,
  zaloUrl: PROJECT_DETAILS.zaloUrl,
  avatar: '/images/chuyen-gia-tu-van-ara-pham-van-dung.webp',
  workingHours: '08:00 – 18:00 (Thứ 2 – Chủ Nhật)',
  editorialNotice:
    'Website khudothiara.com.vn là kênh cung cấp thông tin, phân tích thị trường và hỗ trợ tư vấn dự án Khu Đô Thị ARA (Khu nhà ở Bình Minh) do chuyên viên tư vấn Phạm Văn Dũng – Địa ốc Á Châu vận hành, không đại diện phát ngôn chính thức thay cho chủ đầu tư. Mọi thông số giá bán, chính sách ưu đãi và tiến độ luôn được phân biệt rõ giữa thông tin đã công bố và thông tin dự kiến tham khảo.',
};

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  h1: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  breadcrumbs: BreadcrumbItem[];
  hasFaqOnPage?: boolean;
}

export const ROUTE_SEO_META: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'Khu Đô Thị ARA Bình Minh | Giá Bán, Vị Trí & Pháp Lý',
    description:
      'Tìm hiểu khu đô thị ARA Bình Minh tại Chánh Phú Hòa, TP.HCM. Cập nhật bảng giá nhà phố, vị trí, mặt bằng, pháp lý, tiến độ và chính sách thanh toán.',
    h1: 'Khu Đô Thị ARA Bình Minh – Chánh Phú Hòa, TP.HCM',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'weekly',
    priority: '1.0',
    breadcrumbs: [{ name: 'Trang chủ', path: '/' }],
    hasFaqOnPage: true,
  },
  '/tong-quan': {
    path: '/tong-quan',
    title: 'Tổng Quan Khu Đô Thị ARA Bình Minh | Quy Mô 19,3 ha & 1.305 Sản Phẩm',
    description:
      'Tổng quan dự án Khu Đô Thị ARA (Khu nhà ở Bình Minh): quy mô 19,3 ha, 1.305 sản phẩm nhà phố 1 trệt 2 lầu, shophouse, hạ tầng điện âm và định hướng phát triển.',
    h1: 'Tổng Quan Khu Đô Thị ARA Bình Minh',
    ogImage: `${SITE_URL}/images/tong-quan-khu-do-thi-ara.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Tổng quan dự án', path: '/tong-quan' },
    ],
  },
  '/vi-tri': {
    path: '/vi-tri',
    title: 'Vị Trí Khu Đô Thị ARA Bình Minh | Kết Nối Chánh Phú Hòa, VSIP 2 & Vành Đai 4',
    description:
      'Phân tích chi tiết vị trí Khu Đô Thị ARA tại Chánh Phú Hòa, mặt tiền trục ĐT741 – đường NE3 (22m), cách KCN VSIP 2 khoảng 5 phút và Thành phố Mới 8 phút.',
    h1: 'Vị Trí Khu Đô Thị ARA Bình Minh & Kết Nối Giao Thông',
    ogImage: `${SITE_URL}/images/vi-tri-ara-binh-minh.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Vị trí & Kết nối', path: '/vi-tri' },
    ],
  },
  '/bang-gia': {
    path: '/bang-gia',
    title: 'Bảng Giá Khu Đô Thị ARA Bình Minh & Chính Sách Thanh Toán Mới Nhất',
    description:
      'Cập nhật giá bán dự kiến nhà phố ARA Bình Minh từ 2,5 tỷ/căn 1 trệt 2 lầu, 4 phương án thanh toán chiết khấu tới 7,5%, vay Vietbank 70% lãi 7,2%/năm, ân hạn gốc 36 tháng.',
    h1: 'Bảng Giá Khu Đô Thị ARA Bình Minh & Chính Sách Thanh Toán',
    ogImage: `${SITE_URL}/images/nha-pho-ara-1-tret-2-lau.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'weekly',
    priority: '0.95',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Bảng giá & Chính sách', path: '/bang-gia' },
    ],
  },
  '/phap-ly': {
    path: '/phap-ly',
    title: 'Pháp Lý Khu Đô Thị ARA Bình Minh | Quy Hoạch 1/500 & Sổ Hồng Lâu Dài',
    description:
      'Thông tin pháp lý Khu Đô Thị ARA (tên pháp lý Khu nhà ở Bình Minh): quy hoạch 1/500, hạ tầng kỹ thuật hoàn thiện, sổ hồng riêng sở hữu lâu dài và quy trình kiểm tra hồ sơ.',
    h1: 'Pháp Lý Khu Đô Thị ARA Bình Minh Gồm Những Gì?',
    ogImage: `${SITE_URL}/images/tien-do-xay-dung-ara-6.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Pháp lý dự án', path: '/phap-ly' },
    ],
  },
  '/chu-dau-tu': {
    path: '/chu-dau-tu',
    title: 'Chủ Đầu Tư Khu Đô Thị ARA Bình Minh | Địa Ốc Bình Minh & Đối Tác',
    description:
      'Tìm hiểu chủ đầu tư Khu Đô Thị ARA là Công ty TNHH Tư Vấn Đầu Tư & Phát Triển Địa Ốc Bình Minh, ngân hàng Vietbank đồng hành và đơn vị tư vấn phân phối dự án.',
    h1: 'Chủ Đầu Tư Khu Đô Thị ARA Bình Minh Là Ai?',
    ogImage: `${SITE_URL}/images/khu-do-thi-ara-binh-minh.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'monthly',
    priority: '0.85',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Chủ đầu tư', path: '/chu-dau-tu' },
    ],
  },
  '/mat-bang': {
    path: '/mat-bang',
    title: 'Mặt Bằng Khu Đô Thị ARA Bình Minh | Sơ Đồ Quy Hoạch 19,3 ha Chi Tiết',
    description:
      'Xem sơ đồ mặt bằng tổng thể Khu Đô Thị ARA quy mô 19,3 ha gồm 1.305 sản phẩm nhà phố, shophouse và 310 căn nhà ở xã hội, đường nội bộ bàn cờ 12m – 22m điện âm.',
    h1: 'Mặt Bằng Tổng Thể Khu Đô Thị ARA Bình Minh (19,3 ha)',
    ogImage: `${SITE_URL}/images/mat-bang-khu-do-thi-ara.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Mặt bằng tổng thể', path: '/mat-bang' },
    ],
  },
  '/nha-pho-ara': {
    path: '/nha-pho-ara',
    title: 'Nhà Phố ARA Bình Minh 1 Trệt 2 Lầu | Thiết Kế, Diện Tích & Bàn Giao',
    description:
      'Chi tiết thiết kế nhà phố ARA Bình Minh 1 trệt 2 lầu hoàn thiện và shophouse thương mại: diện tích lô 60m² – 100m², công năng tối ưu ở thực và khai thác cho thuê.',
    h1: 'Thiết Kế Nhà Phố ARA Bình Minh 1 Trệt 2 Lầu & Shophouse',
    ogImage: `${SITE_URL}/images/nha-pho-ara-1-tret-2-lau.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Nhà phố ARA', path: '/nha-pho-ara' },
    ],
  },
  '/tien-ich': {
    path: '/tien-ich',
    title: 'Tiện Ích Khu Đô Thị ARA Bình Minh | Công Viên Xanh & Liên Kết 3–8 Phút',
    description:
      'Khám phá hệ thống tiện ích nội khu (công viên trung tâm, đại lộ shophouse, trường mầm non, điện âm 100%) và liên kết ngoại khu 3–8 phút quanh Khu Đô Thị ARA.',
    h1: 'Hệ Thống Tiện Ích Nội Khu & Ngoại Khu Khu Đô Thị ARA',
    ogImage: `${SITE_URL}/images/tien-ich-khu-do-thi-ara.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'monthly',
    priority: '0.85',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Tiện ích dự án', path: '/tien-ich' },
    ],
  },
  '/tien-do': {
    path: '/tien-do',
    title: 'Tiến Độ Khu Đô Thị ARA Bình Minh | Ảnh Thực Tế Hạ Tầng & Xây Dựng',
    description:
      'Cập nhật tiến độ xây dựng thực tế Khu Đô Thị ARA Bình Minh: hạ tầng đường nhựa 12m–22m, điện âm, công viên trung tâm hiện hữu và các dãy nhà phố đang thi công.',
    h1: 'Tiến Độ Xây Dựng Thực Tế Khu Đô Thị ARA Bình Minh',
    ogImage: `${SITE_URL}/images/tien-do-xay-dung-ara-1.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Tiến độ xây dựng', path: '/tien-do' },
    ],
  },
  '/tin-tuc': {
    path: '/tin-tuc',
    title: 'Tin Tức & Phân Tích Chuyên Sâu Khu Đô Thị ARA Bình Minh',
    description:
      'Tổng hợp bài viết phân tích quy hoạch, vị trí, bảng giá, pháp lý, bài toán tài chính và tiến độ thực tế tại Khu Đô Thị ARA Bình Minh, Chánh Phú Hòa.',
    h1: 'Tin Tức & Cẩm Nang Đầu Tư Khu Đô Thị ARA Bình Minh',
    ogImage: `${SITE_URL}/images/phoi-canh-ara-binh-minh.webp`,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'weekly',
    priority: '0.85',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Tin tức & Bài viết', path: '/tin-tuc' },
    ],
  },
  '/lien-he': {
    path: '/lien-he',
    title: 'Liên Hệ Tư Vấn & Đăng Ký Tham Quan Khu Đô Thị ARA Bình Minh',
    description:
      'Liên hệ chuyên viên tư vấn Phạm Văn Dũng – Địa ốc Á Châu qua Hotline/Zalo 0972.114.877 để nhận bảng giá, sơ đồ mặt bằng và đăng ký tham quan thực tế dự án ARA.',
    h1: 'Liên Hệ Tư Vấn & Tham Quan Thực Tế Khu Đô Thị ARA',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Liên hệ tư vấn', path: '/lien-he' },
    ],
  },
  '/chinh-sach-bao-mat': {
    path: '/chinh-sach-bao-mat',
    title: 'Chính Sách Bảo Mật, Điều Khoản & Minh Bạch Thông Tin | khudothiara.com.vn',
    description:
      'Chính sách bảo mật dữ liệu khách hàng, điều khoản sử dụng, miễn trừ trách nhiệm và cơ chế cập nhật – đính chính thông tin trên website tư vấn dự án Khu Đô Thị ARA.',
    h1: 'Chính Sách Bảo Mật & Cơ Chế Minh Bạch Thông Tin',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'monthly',
    priority: '0.5',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Chính sách bảo mật', path: '/chinh-sach-bao-mat' },
    ],
  },
  '/404': {
    path: '/404',
    title: 'Không Tìm Thấy Trang (404) | Khu Đô Thị ARA Bình Minh',
    description:
      'Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển. Vui lòng quay lại trang chủ Khu Đô Thị ARA Bình Minh.',
    h1: 'Không Tìm Thấy Trang Yêu Cầu',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: true,
    lastmod: SITE_LAST_UPDATED,
    changefreq: 'monthly',
    priority: '0.1',
    breadcrumbs: [{ name: 'Trang chủ', path: '/' }],
  },
};

export function normalizePathname(rawPathname: string): string {
  const clean = rawPathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function getCanonicalUrl(pathname: string): string {
  const normalized = normalizePathname(pathname);
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function getArticleSeoMeta(article: ProjectArticle): RouteSeoMeta {
  const path = `/bai-viet/${article.slug}`;
  const ogImage = article.image.startsWith('http')
    ? article.image
    : `${SITE_URL}${article.image.startsWith('/') ? article.image : `/${article.image}`}`;

  return {
    path,
    title: article.seoTitle,
    description: article.seoDescription,
    h1: article.title,
    ogImage,
    ogType: 'article',
    noindex: article.status !== 'published',
    lastmod: article.isoUpdatedDate || article.isoDate,
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Trang chủ', path: '/' },
      { name: 'Tin tức & Bài viết', path: '/tin-tuc' },
      { name: article.title, path },
    ],
  };
}

export function buildRouteJsonLd(meta: RouteSeoMeta, article?: ProjectArticle): Record<string, unknown> {
  const canonicalUrl = getCanonicalUrl(meta.path);
  const ogImage = meta.ogImage || DEFAULT_OG_IMAGE;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: ROUTE_SEO_META['/'].description,
      inLanguage: 'vi-VN',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': ['Organization', 'RealEstateAgent'],
      '@id': `${SITE_URL}/#organization`,
      name: 'Kênh Tư Vấn Dự Án Khu Đô Thị ARA Bình Minh – Phạm Văn Dũng',
      alternateName: 'Khu Đô Thị ARA Bình Minh',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#logo`,
        url: SITE_LOGO_URL,
        caption: 'Logo dự án Khu Đô Thị ARA Bình Minh',
      },
      image: {
        '@type': 'ImageObject',
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 600,
        caption: 'Phối cảnh đại lộ thương mại Khu Đô Thị ARA Bình Minh',
      },
      telephone: '+84-972-114-877',
      priceRange: 'Từ 2,5 Tỷ VND (dự kiến)',
      areaServed: {
        '@type': 'Place',
        name: 'Chánh Phú Hòa, TP. Hồ Chí Minh & khu vực giáp ranh Bình Dương',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Mặt tiền trục ĐT741 – Đường NE3, Chánh Phú Hòa, liền kề KCN VSIP 2 & Vành Đai 4',
        addressLocality: 'TP. Hồ Chí Minh',
        addressCountry: 'VN',
      },
      openingHours: 'Mo-Su 08:00-18:00',
      sameAs: [PROJECT_DETAILS.zaloUrl],
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'vi-VN',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImage,
        caption: meta.h1,
      },
      dateModified: meta.lastmod,
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: meta.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: getCanonicalUrl(crumb.path),
      })),
    },
  ];

  if (article) {
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: article.title,
      description: article.seoDescription,
      image: {
        '@type': 'ImageObject',
        url: ogImage,
        caption: article.imageCaption,
      },
      datePublished: article.isoDate,
      dateModified: article.isoUpdatedDate || article.isoDate,
      inLanguage: 'vi-VN',
      articleSection: article.categoryName,
      keywords: article.keywords.join(', '),
      author: {
        '@type': 'Person',
        name: article.author.name,
        jobTitle: article.author.role,
        url: `${SITE_URL}/lien-he`,
      },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
    });
  }

  if (meta.hasFaqOnPage) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: FAQ_LIST.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
