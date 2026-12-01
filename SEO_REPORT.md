# BÁO CÁO NÂNG CẤP WEBSITE CHUẨN SEO – KHU ĐÔ THỊ ARA BÌNH MINH

- **Website:** https://www.khudothiara.com.vn/
- **Kho mã nguồn:** GitHub (`Haven_Living` – React 19 + Vite 8 + TypeScript + Tailwind CSS v4 + Vercel)
- **Ngày thực hiện:** 30/11/2026
- **Nguyên tắc tuân thủ:** Google Search Essentials, bảo toàn 100% nhận diện thương hiệu/giao diện/thông tin liên hệ hiện tại, không SEO mũ đen, không tự bịa đặt dữ liệu chưa xác thực, không cam kết thứ hạng Top 1 giả tạo.

---

## 1. Tóm Tắt Thực Trạng Website Trước Khi Nâng Cấp

Qua quá trình audit toàn bộ mã nguồn (`index.html`, `vercel.json`, `vite.config.ts`, `package.json`, `src/*`, `public/*`), các điểm nghẽn SEO cốt lõi trước khi nâng cấp gồm:

1. **Rủi ro Render & Cloaking/Mismatch:** `index.html` trước đây chứa một bản HTML tĩnh viết tay tách rời bên trong `<div id="root">` chỉ phục vụ trang chủ, trong khi các URL con (`/bai-viet/*`) vẫn trả về `index.html` của trang chủ trước khi JavaScript chạy (`createRoot` ghi đè toàn bộ DOM).
2. **Lỗi Soft 404 trên Vercel:** `vercel.json` cấu hình rewrite catch-all `/(.*) -> /index.html`, khiến mọi URL sai/không tồn tại đều trả về HTTP 200 cùng nội dung trang chủ thay vì HTTP 404 thực.
3. **Thiếu kiến trúc Topic Cluster đa trang:** Toàn bộ nội dung về tổng quan, vị trí, bảng giá, pháp lý, chủ đầu tư, mặt bằng, nhà phố, tiện ích, tiến độ dồn vào một trang chủ duy nhất (chưa có URL độc lập nhắm từng nhóm ý định tìm kiếm).
4. **Tài nguyên hình ảnh quá nặng (~38 MB gốc):** Nhiều tệp PNG/JPG gốc đặt trực tiếp trong `public/assets/aistudio/` chưa tối ưu dung lượng (có ảnh đơn lẻ 7,0 MB – 8,6 MB, sơ đồ mặt bằng 4,2 MB), ảnh hưởng trực tiếp tới LCP và tải trang trên di động 4G.
5. **Thiếu hệ thống E-E-A-T & Minh bạch vai trò:** Chưa tách rõ website là kênh tư vấn dự án do chuyên viên Phạm Văn Dũng – Địa ốc Á Châu vận hành (cần phân biệt với cổng thông tin chủ đầu tư), chưa có trang `/chinh-sach-bao-mat` và `/lien-he` riêng, chưa phân biệt nhãn `Phối cảnh minh họa` và `Ảnh chụp thực tế`.
6. **Chưa có hạ tầng đo lường chuyển đổi & kiểm chứng SEO:** Chưa tích hợp cấu trúc GA4 an toàn qua biến môi trường (`VITE_GA4_MEASUREMENT_ID`), chưa có biến `VITE_GSC_VERIFICATION`, `sitemap.xml` phải cập nhật thủ công.

---

## 2. Danh Sách Lỗi SEO Đã Phát Hiện & Đã Khắc Phục

| # | Vấn đề phát hiện | Giải pháp đã triển khai | Trạng thái |
|---|---|---|---|
| 1 | `index.html` viết tay nội dung tĩnh khác với React DOM | Chuyển sang **Build-time SSG Pre-rendering thực** từ chính component React (`src/entry-server.tsx` + `scripts/prerender.mjs` + `hydrateRoot`) | Đã khắc phục |
| 2 | Catch-all rewrite `/(.*) -> /index.html` gây Soft 404 | Gỡ rewrite catch-all trong `vercel.json`, bật `cleanUrls: true`, sinh `dist/404.html` (`noindex, follow`) để Vercel trả **HTTP 404 thật** | Đã khắc phục |
| 3 | Chưa ép canonical host `www` vs `non-www` | Thêm rule 301 redirect `khudothiara.com.vn` -> `https://www.khudothiara.com.vn/:path` trong `vercel.json` | Đã khắc phục |
| 4 | Thiếu các trang chủ đề chuyên sâu (Topic Cluster) | Xây dựng 12 trang tĩnh độc lập + 6 bài phân tích chuyên sâu (tổng 19 URL indexable) | Đã khắc phục |
| 5 | Ảnh PNG/JPG dung lượng lớn (~38 MB) | Chuyển đổi toàn bộ 20 ảnh hiển thị sang định dạng **WebP** chuẩn tên SEO trong `/public/images/` (giảm còn ~3,8 MB, giảm ~90%) | Đã khắc phục |
| 6 | Thiếu thuộc tính `width`/`height`, `fetchpriority` cho LCP | Bổ sung `width`, `height`, `loading="eager" fetchPriority="high"` + `<link rel="preload">` cho ảnh Hero LCP; `loading="lazy"` cho ảnh dưới màn hình đầu | Đã khắc phục |
| 7 | `sitemap.xml` cập nhật thủ công | Tự động sinh `dist/sitemap.xml` & `public/sitemap.xml` ngay trong bước build (chỉ gồm 19 URL canonical HTTP 200, loại trừ `404` và bài `draft`) | Đã khắc phục |
| 8 | Chưa chuẩn hóa Title / Description / H1 trang chủ | Cập nhật đúng bộ Title, Meta Description và H1 duy nhất cho từ khóa **Khu Đô Thị ARA Bình Minh** | Đã khắc phục |
| 9 | Rủi ro Hydration mismatch (`new Date().getFullYear()`) | Cố định năm hiển thị & SSR-safe rendering trong `Footer.tsx`, `SafeImage.tsx` | Đã khắc phục |
| 10 | Chưa có Schema JSON-LD theo từng trang & Breadcrumb | Tập trung hóa `@graph` JSON-LD trong `src/data/seoConfig.ts` cho mọi route (Homepage, Subpages, Articles, 404) | Đã khắc phục |

---

## 3. Cấu Trúc URL Mới & Bản Đồ Route Toàn Site

Website được nâng cấp lên **20 tệp HTML pre-render tĩnh** trong `dist/` (**19 URL lập chỉ mục** + **1 trang `404.html` không lập chỉ mục**). Toàn bộ 4 đường dẫn `/bai-viet/*` cũ được **giữ nguyên 100%** để bảo toàn lịch sử index.

| Nhóm trang | URL Canonical | Tệp HTML xuất ra (`dist/`) | Trạng thái Index |
|---|---|---|---|
| Trang chủ (Pillar) | `https://www.khudothiara.com.vn/` | `dist/index.html` | `index, follow` |
| Topic Hub | `https://www.khudothiara.com.vn/tong-quan` | `dist/tong-quan/index.html` | `index, follow` |
| Topic Hub | `https://www.khudothiara.com.vn/vi-tri` | `dist/vi-tri/index.html` | `index, follow` |
| Topic Hub | `https://www.khudothiara.com.vn/bang-gia` | `dist/bang-gia/index.html` | `index, follow` |
| Topic Hub | `https://www.khudothiara.com.vn/phap-ly` | `dist/phap-ly/index.html` | `index, follow` |
| Topic Hub | `https://www.khudothiara.com.vn/chu-dau-tu` | `dist/chu-dau-tu/index.html` | `index, follow` |
| Topic Hub | `https://www.khudothiara.com.vn/mat-bang` | `dist/mat-bang/index.html` | `index, follow` |
| Topic Hub | `https://www.khudothiara.com.vn/nha-pho-ara` | `dist/nha-pho-ara/index.html` | `index, follow` |
| Topic Hub | `https://www.khudothiara.com.vn/tien-ich` | `dist/tien-ich/index.html` | `index, follow` |
| Topic Hub | `https://www.khudothiara.com.vn/tien-do` | `dist/tien-do/index.html` | `index, follow` |
| Chuyên mục Tin tức | `https://www.khudothiara.com.vn/tin-tuc` | `dist/tin-tuc/index.html` | `index, follow` |
| Liên hệ tư vấn | `https://www.khudothiara.com.vn/lien-he` | `dist/lien-he/index.html` | `index, follow` |
| Minh bạch & Bảo mật | `https://www.khudothiara.com.vn/chinh-sach-bao-mat` | `dist/chinh-sach-bao-mat/index.html` | `index, follow` |
| Bài viết (cũ - giữ nguyên) | `/bai-viet/khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu` | `dist/bai-viet/.../index.html` | `index, follow` |
| Bài viết (cũ - giữ nguyên) | `/bai-viet/khong-gian-song-xanh-va-he-tien-ich-noi-khu-khu-do-thi-ara` | `dist/bai-viet/.../index.html` | `index, follow` |
| Bài viết (cũ - giữ nguyên) | `/bai-viet/bai-toan-dong-tien-so-huu-nha-pho-ara-2-5-ty-lai-suat-7-2` | `dist/bai-viet/.../index.html` | `index, follow` |
| Bài viết (cũ - giữ nguyên) | `/bai-viet/cap-nhat-tien-do-xay-dung-va-phap-ly-so-hong-khu-do-thi-ara` | `dist/bai-viet/.../index.html` | `index, follow` |
| Bài viết (mới - xác thực) | `/bai-viet/vi-tri-khu-do-thi-ara-ket-noi-vsip-2-va-vanh-dai-4` | `dist/bai-viet/.../index.html` | `index, follow` |
| Bài viết (mới - xác thực) | `/bai-viet/co-nen-mua-nha-pho-khu-do-thi-ara-binh-minh` | `dist/bai-viet/.../index.html` | `index, follow` |
| Trang lỗi 404 | *(mọi URL không tồn tại)* | `dist/404.html` | `noindex, follow` |

---

## 4. Giải Pháp Render / Pre-render (Build-time SSG trên React + Vite)

- **Kiến trúc lựa chọn:** Giữ nguyên **React + Vite + TypeScript** (không chuyển framework sang Next.js vì không cần backend SSR động; toàn bộ nội dung dự án bất động sản mang tính biên tập tĩnh rất phù hợp với Build-time SSG).
- **Quy trình build (`package.json`):**
  ```bash
  vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs
  ```
- **Cơ chế hoạt động:**
  1. `vite build` đóng gói tài nguyên client (JS/CSS phân tách chunk + WebP assets).
  2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` biên dịch entry SSR của ứng dụng React.
  3. `scripts/prerender.mjs` gọi `renderToString(<App initialPath={route} />)` cho từng route trong 20 route, bơm trực tiếp HTML React thực vào `#root`, chèn thẻ `<head>` SEO + JSON-LD riêng cho từng trang, sinh `sitemap.xml` và dọn sạch `dist-ssr/`.
  4. Trên trình duyệt người dùng, `src/main.tsx` tự động dùng `hydrateRoot` khi phát hiện HTML đã pre-render và fallback sang `createRoot` trong môi trường `vite dev`.
- **Kết quả kiểm thử cục bộ:** 20/20 tệp HTML đều có thẻ `<main>` đầy đủ nội dung (36,4 KB – 181,1 KB), không trùng Title/Description, đúng 1 thẻ `<h1>` mỗi trang, 0 lỗi verify.

---

## 5. Meta Title, Meta Description & H1 Của Từng Trang

- **Trang chủ (`/`):**
  - **Title:** `Khu Đô Thị ARA Bình Minh | Giá Bán, Vị Trí & Pháp Lý`
  - **Description:** `Tìm hiểu khu đô thị ARA Bình Minh tại Chánh Phú Hòa, TP.HCM. Cập nhật bảng giá nhà phố, vị trí, mặt bằng, pháp lý, tiến độ và chính sách thanh toán.`
  - **H1:** `Khu Đô Thị ARA Bình Minh – Chánh Phú Hòa, TP.HCM`
- **Toàn bộ 18 trang con & bài viết còn lại:** Quản lý tập trung tại `src/data/seoConfig.ts` (`ROUTE_SEO_META` và `getArticleSeoMeta`), đảm bảo 100% **duy nhất** trên toàn site, khớp chuẩn ý định tìm kiếm (search intent) và đồng bộ giữa HTML SSG build-time lẫn client navigation (`syncClientHeadMeta`).

---

## 6. Schema Structured Data (JSON-LD) Đã Triển Khai

Mọi trang đều nhúng `<script id="ara-route-jsonld" type="application/ld+json">` chuẩn `@graph` Schema.org (đã kiểm tra JSON hợp lệ trên 20/20 trang):

- **Toàn site:** `WebSite`, `Organization` + `RealEstateAgent` (khai báo minh bạch đơn vị tư vấn Phạm Văn Dũng – Địa ốc Á Châu, hotline `+84-972-114-877`, khu vực phục vụ Chánh Phú Hòa, giờ làm việc, liên kết Zalo), `WebPage`, `BreadcrumbList`, `ImageObject`.
- **Trang chủ (`/`):** Bổ sung `FAQPage` ánh xạ 1-1 với 5 câu hỏi thường gặp hiển thị công khai trong `FAQSection.tsx`.
- **6 trang bài viết (`/bai-viet/*`):** Bổ sung `Article` gồm `headline`, `description`, `image`, `datePublished`, `dateModified`, `author` (`Person`: Phạm Văn Dũng), `publisher`, `articleSection`, `keywords`.
- **Không dùng Schema spam:** Không gắn `AggregateRating` hay `Review` ảo khi chưa có đánh giá xác thực từ khách hàng thực.

---

## 7. Kế Hoạch Nội Dung & Danh Sách Bài Viết (20 Chủ Đề Topic Cluster)

Kế hoạch 20 chủ đề được lưu đầy đủ trong `CONTENT_PLAN_20_TOPICS` (`src/data/articlesData.ts`):

- **13 chủ đề đã xuất bản nội dung thực** (phủ qua 9 trang Topic Hub + 6 bài viết chi tiết + mục FAQ trang chủ) dựa hoàn toàn trên dữ liệu dự án hiện có (quy mô 19,3 ha, 1.305 sản phẩm, ĐT741 – NE3 – VSIP 2 – Vành Đai 4, giá dự kiến từ 2,5 tỷ, gói vay Vietbank 70% lãi 7,2%/năm, ân hạn gốc 36 tháng, cam kết thuê lại 12 triệu/tháng cho 50 căn đầu, hạ tầng thực tế).
- **7 chủ đề giữ trạng thái bản nháp (`draft`)** vì cần dữ liệu thực tế bổ sung trước khi xuất bản (không tự bịa đặt):
  1. *Kết nối từ ARA đến KCN VSIP 2* → Cần ảnh đo Google Maps & thời gian thực giờ cao điểm.
  2. *Tiềm năng phát triển khu vực Chánh Phú Hòa* → Cần số liệu quy hoạch hành chính & danh mục hạ tầng công bố chính thức.
  3. *Chi phí sở hữu nhà phố ARA (thuế, phí công chứng, phí quản lý)* → Cần biểu phí quản lý dự kiến & danh mục bàn giao từ CĐT.
  4. *Hướng dẫn tham quan dự án ARA Bình Minh* → Cần tọa độ ghim Google Maps chính xác của nhà mẫu/văn phòng bán hàng.
  5. *So sánh ARA với các dự án lân cận* → Cần bảng giá & pháp lý thực tế cùng thời điểm của 2–3 dự án lân cận.
  6. *Những lưu ý khi mua nhà phố tại ARA* → Cần mẫu Hợp đồng mua bán & lịch thanh toán 20 đợt chi tiết.
  7. *Phân tích nhu cầu ở thực và cho thuê quanh VSIP 2* → Cần khảo sát mặt bằng giá thuê thực tế quanh Chánh Phú Hòa – VSIP 2.

---

## 8. Tối Ưu Hình Ảnh & Core Web Vitals

1. **Chuyển đổi WebP & Chuẩn tên SEO:** Toàn bộ 20 hình ảnh hiển thị được tối ưu sang WebP trong `/public/images/` (ví dụ: `khu-do-thi-ara-binh-minh.webp`, `mat-bang-khu-do-thi-ara.webp`, `tien-do-xay-dung-ara-1..6.webp`). Tổng dung lượng ảnh hiển thị giảm từ **~38 MB xuống ~3,8 MB (giảm ~90%)**.
2. **Tối ưu LCP & CLS:**
   - Preload ảnh Hero LCP (`<link rel="preload" as="image" href="/images/khu-do-thi-ara-binh-minh.webp" type="image/webp" fetchpriority="high" />`).
   - Đặt `loading="eager" fetchPriority="high"` cho ảnh trên màn hình đầu (Hero & ảnh đại diện chuyên viên); `loading="lazy" decoding="async"` cho ảnh phía dưới.
   - Bổ sung `width`/`height` và khung `aspect-*` trên ảnh để hạn chế Cumulative Layout Shift (CLS).
3. **Tối ưu JS/CSS & Hiệu ứng:**
   - Phân tách chunk vendor trong `vite.config.ts` (`vendor-react`: 205,7 KB, `vendor-motion`: 118,3 KB, `vendor-icons`: 19,7 KB, `index.js`: 263,9 KB, `index.css`: 67,3 KB — chưa nén gzip/brotli).
   - Bổ sung `@media (prefers-reduced-motion: reduce)` trong `src/index.css` và `{ passive: true }` cho các scroll listener.
   - Cấu hình cache `public, max-age=31536000, immutable` cho `/assets/*` và `/images/*` trong `vercel.json`.

---

## 9. Cải Thiện Độ Tin Cậy (E-E-A-T) & Minh Bạch Thông Tin

- **Công khai vai trò vận hành website:** Footer, trang `/lien-he`, trang `/chinh-sach-bao-mat`, tất cả trang Topic Hub và bài viết đều ghi rõ website do **Phạm Văn Dũng – Phó Phòng Kinh Doanh, Địa ốc Á Châu** vận hành với vai trò kênh cung cấp thông tin & tư vấn dự án, không đại diện phát ngôn thay Chủ đầu tư.
- **Tác giả & ngày cập nhật:** Tất cả bài viết hiển thị tác giả, chức danh, ngày đăng, ngày cập nhật mới nhất, mục lục (TOC), hộp nguồn tham khảo và khung tác giả E-E-A-T.
- **Phân biệt hình ảnh minh họa vs thực tế:** Gắn nhãn rõ `Phối cảnh minh họa` trên ảnh phối cảnh 3D và `Ảnh chụp thực tế` / `Ảnh thực tế` trên bộ ảnh tiến độ hạ tầng tại công trường.
- **Phân biệt thông tin dự kiến vs đã công bố:** Giá bán `từ 2,5 tỷ/căn`, chính sách vay/chiết khấu và mốc bàn giao Quý IV/2026 – 2027 đều ghi rõ bối cảnh dự kiến/áp dụng theo từng đợt để tránh gây hiểu nhầm.

---

## 10. Cấu Hình Vercel, Domain Canonical, Sitemap & Robots.txt

- **`vercel.json`:**
  - `"framework": "vite"`, `"cleanUrls": true`, `"trailingSlash": false`.
  - **Redirect 301:** `khudothiara.com.vn` -> `https://www.khudothiara.com.vn/:path`.
  - **Real HTTP 404:** Không còn catch-all SPA rewrite; Vercel tự phục vụ `dist/404.html` với HTTP status 404 cho các URL không tồn tại.
  - **Security & Cache Headers:** `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, immutable cache 1 năm cho `/assets/*` và `/images/*`, cache 1 giờ + SWR cho `robots.txt` và `sitemap.xml`.
- **`public/robots.txt`:** Cho phép toàn bộ bot tìm kiếm (`Googlebot`, `Google-Extended`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `*`) thu thập dữ liệu, khai báo `Sitemap: https://www.khudothiara.com.vn/sitemap.xml`.
- **`dist/sitemap.xml` & `public/sitemap.xml`:** Tự động tạo khi build với đúng **19 URL canonical indexable** (`lastmod`, `changefreq`, `priority`), không chứa `404`, không chứa URL draft.

---

## 11. Cấu Hình Đo Lường GA4 & Google Search Console (GSC)

- **GA4 an toàn (không chứa ID giả, không gửi PII):** `src/utils/analytics.ts` chỉ kích hoạt `gtag.js` khi biến môi trường `VITE_GA4_MEASUREMENT_ID` được khai báo trên Vercel.
- **Các sự kiện chuyển đổi đã gắn sẵn:**
  - `page_view` (đồng bộ trên mỗi route chuyển trang)
  - `click_hotline` (Navbar, Hero, Profile, Article CTA, Footer, Floating bar)
  - `click_zalo` (Location, MasterPlan, Policies, ActualProgress, Article CTA, Footer, Floating bar)
  - `click_price_list` / `click_masterplan` / `click_legal_docs` / `click_site_tour` (Subpages)
  - `submit_consult_form` (ConsultModal & trang `/lien-he` — chỉ ghi nhận loại nhu cầu, **không gửi họ tên/SĐT lên GA4**)
  - `view_article` (khi mở bài viết `/bai-viet/:slug`)
- **Xác minh Google Search Console:** Khai báo biến `VITE_GSC_VERIFICATION` trong Vercel Environment Variables; `scripts/prerender.mjs` tự động nhúng `<meta name="google-site-verification" ... />` vào toàn bộ trang HTML khi build.
- Tham chiếu cấu hình mẫu trong `.env.example`.

---

## 12. Kết Quả Kiểm Tra Build, TypeScript & Xác Thực Đầu Ra Cục Bộ

Các kết quả đã chạy và đo thực tế tại môi trường build cục bộ:

- **`tsc --noEmit` (`npm run lint`):** Thành công, **0 lỗi TypeScript**.
- **`npm run build` (Client + SSR + SSG Prerender):** Thành công, xuất ra **20 tệp HTML** và tự động tạo `sitemap.xml`.
- **Script kiểm thử tự động toàn bộ `dist/`:**
  - **20/20 trang** có nội dung React `<main>` thực, đúng 1 thẻ `<h1>`, JSON-LD `@graph` hợp lệ, không thiếu thuộc tính `alt`.
  - **19/19 trang indexable** có `<title>`, `<meta name="description">` duy nhất và `<link rel="canonical">` chuẩn `https://www.khudothiara.com.vn/...`.
  - **`dist/404.html`** có `<meta name="robots" content="noindex, follow">`.
  - **`dist/sitemap.xml`** có đúng 19 URL, không chứa 404.
- **Lưu ý trung thực về phạm vi đo lường:** Các chỉ số trực tuyến trên domain thực (`Google PageSpeed Insights / Lighthouse` trên production, `Google Rich Results Test`, `HTTP 404/301 live headers` trên Vercel edge) **chưa thể đo trực tiếp trong môi trường cục bộ** và cần chạy kiểm tra ngay sau khi push code lên GitHub & Vercel deploy hoàn tất (xem Mục 15).

---

## 13. Danh Sách Tệp Đã Tạo Mới & Cập Nhật

- **Tạo mới:**
  - `scripts/prerender.mjs` – Script Build-time SSG pre-rendering & auto-generate `sitemap.xml`
  - `src/entry-server.tsx` – SSR entry point render React component và head metadata
  - `src/data/seoConfig.ts` – Quản lý tập trung Meta SEO, Canonical, Breadcrumb, E-E-A-T profile & JSON-LD `@graph`
  - `src/data/subPagesData.ts` – Nội dung chuyên sâu độc lập cho 9 trang Topic Cluster
  - `src/utils/analytics.ts` – Module GA4 PII-safe qua biến môi trường
  - `src/components/SubPageLayout.tsx`, `NewsListPage.tsx`, `ContactPage.tsx`, `PrivacyPolicyPage.tsx`, `NotFoundPage.tsx`
  - `public/images/*.webp` – 20 tệp ảnh WebP tối ưu chuẩn tên SEO
  - `SEO_REPORT.md` – Báo cáo tổng kết nâng cấp SEO
- **Cập nhật:**
  - `index.html`, `package.json`, `vite.config.ts`, `vercel.json`, `.env.example`, `src/main.tsx`, `src/App.tsx`, `src/index.css`
  - `src/data/projectData.ts`, `src/data/articlesData.ts`
  - `src/components/Hero.tsx`, `PersonalProfile.tsx`, `Overview.tsx`, `Location.tsx`, `Amenities.tsx`, `MasterPlan.tsx`, `Policies.tsx`, `ActualProgress.tsx`, `ArticlesSection.tsx`, `ArticleDetailPage.tsx`, `Navbar.tsx`, `Footer.tsx`, `FloatingActions.tsx`, `ConsultModal.tsx`, `SafeImage.tsx`

---

## 14. Các Thông Tin Thực Tế Chủ Website Cần Cung Cấp / Bổ Sung Sau Khi Deploy

1. **Biến môi trường trên Vercel (Settings → Environment Variables):**
   - `VITE_GA4_MEASUREMENT_ID` (ví dụ `G-XXXXXXXXXX`) để bật đo lường lưu lượng & sự kiện chuyển đổi.
   - `VITE_GSC_VERIFICATION` (mã token từ Google Search Console nếu chọn xác minh bằng thẻ HTML meta).
2. **Cấu hình Domain trên Vercel:** Đảm bảo cả `www.khudothiara.com.vn` (Primary) và `khudothiara.com.vn` (Redirect 301 sang `www`) đều đã gắn chứng chỉ SSL hợp lệ.
3. **Dữ liệu xác thực cho 7 bài nháp (`draft`):** Bổ sung ảnh chụp Google Maps thực tế, lịch thanh toán 20 đợt chi tiết, biểu phí quản lý dự kiến, tọa độ nhà mẫu/văn phòng bán hàng và khảo sát giá thuê thực tế để xuất bản thêm bài mà không ảnh hưởng tính chính xác.
4. **Hồ sơ ảnh thực tế định kỳ:** Bổ sung ảnh công trường cập nhật theo từng tháng/quý (ghi rõ tháng chụp) để tăng tín hiệu freshness cho trang `/tien-do` và bài viết tiến độ.

---

## 15. Checklist Kiểm Tra Sau Khi Deploy Lên Vercel (Post-Deploy QA)

- [ ] Truy cập `https://khudothiara.com.vn/` kiểm tra tự động chuyển hướng **HTTP 301** về `https://www.khudothiara.com.vn/`.
- [ ] Truy cập một URL sai (ví dụ `https://www.khudothiara.com.vn/trang-khong-ton-tai`) và kiểm tra trong DevTools Network trả **HTTP Status 404** (không còn 200 Soft 404).
- [ ] Xem `View Page Source` (`Ctrl+U`) trên `/`, `/bang-gia`, `/vi-tri`, `/phap-ly`, `/bai-viet/khu-do-thi-ara-quy-mo-19-3ha-tam-diem-an-cu-dau-tu` xác nhận có đầy đủ HTML tiếng Việt, đúng 1 `<h1>`, đúng `<title>`, `<link rel="canonical">` và `<script id="ara-route-jsonld">`.
- [ ] Kiểm tra `https://www.khudothiara.com.vn/robots.txt` và `https://www.khudothiara.com.vn/sitemap.xml` tải bình thường (HTTP 200).
- [ ] Submit lại `https://www.khudothiara.com.vn/sitemap.xml` trong **Google Search Console** và dùng *URL Inspection* yêu cầu thu thập lại các trang trọng điểm (`/`, `/bang-gia`, `/vi-tri`, `/phap-ly`, `/mat-bang`, `/tien-do`).
- [ ] Chạy **Google Rich Results Test** với `/` (kiểm tra `FAQPage`, `BreadcrumbList`) và một bài `/bai-viet/*` (kiểm tra `Article`, `BreadcrumbList`).
- [ ] Chạy **PageSpeed Insights** (Mobile & Desktop) cho `/` và `/bang-gia`, ghi nhận điểm LCP/CLS/INP thực tế sau deploy.

---

## 16. Kế Hoạch Duy Trì SEO Tự Nhiên 30 – 90 Ngày (White-Hat)

- **Ngày 1 – 30 (Lập chỉ mục & Nền tảng kỹ thuật):**
  - Theo dõi báo cáo *Indexing / Pages* trên Google Search Console đảm bảo 19/19 URL trong sitemap được index sạch, không phát sinh lỗi Soft 404 hay Duplicate canonical.
  - Kiểm tra GA4 ghi nhận đều các sự kiện `click_hotline`, `click_zalo`, `submit_consult_form`.
- **Ngày 31 – 60 (Tăng chiều sâu nội dung & E-E-A-T):**
  - Hoàn thiện dữ liệu thực tế để xuất bản lần lượt 4–7 bài trong nhóm bản nháp (`CONTENT_PLAN_20_TOPICS`), chèn liên kết nội bộ chặt chẽ về các trang Topic Hub (`/vi-tri`, `/bang-gia`, `/phap-ly`, `/nha-pho-ara`).
  - Cập nhật ảnh tiến độ thực tế mới nhất tại `/tien-do` và bài viết tiến độ định kỳ mỗi tháng.
- **Ngày 61 – 90 (Tối ưu CTR & Tín hiệu thương hiệu tự nhiên):**
  - Đọc dữ liệu *Search Performance* trên GSC (truy vấn có lượng hiển thị cao ở vị trí 6–20 nhưng CTR thấp) để tinh chỉnh lại tiêu đề/mô tả tự nhiên và bổ sung câu hỏi khách hàng hay tìm vào mục FAQ/bài phân tích.
  - Xây dựng hiện diện thương hiệu minh bạch (Google Business Profile nếu có văn phòng giao dịch cố định, kênh Zalo/YouTube/Facebook chia sẻ video khảo sát thực tế dự án ARA Bình Minh gắn link về đúng trang chuyên mục tương ứng).

---

## 17. Tuyên Bố Minh Bạch Về Giới Hạn SEO

Nâng cấp kỹ thuật, nội dung Topic Cluster, SSG pre-rendering, tốc độ tải ảnh WebP và dữ liệu có cấu trúc giúp website đáp ứng đầy đủ tiêu chuẩn thu thập dữ liệu, lập chỉ mục và trải nghiệm người dùng của Google Search Essentials. Tuy nhiên, thứ hạng thực tế trên Google còn phụ thuộc vào độ tuổi tên miền, mức độ cạnh tranh từ khóa tại từng thời điểm, tín hiệu thương hiệu tự nhiên và lịch sử cập nhật nội dung liên tục sau khi triển khai.
