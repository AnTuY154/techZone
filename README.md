# TechZone Web

TechZone là website giới thiệu và bán các sản phẩm công nghệ điện tử như quạt mini, sạc dự phòng, cáp sạc, tai nghe, phụ kiện điện thoại và các món đồ công nghệ tiện ích. Dự án được định hướng xây dựng bằng Next.js, TypeScript và Tailwind CSS, có cấu trúc rõ ràng để dễ phát triển từ website giới thiệu sản phẩm thành một website thương mại điện tử đầy đủ.

## 1. Mục tiêu dự án

TechZone tập trung vào ba mục tiêu chính:

- Xây dựng giao diện hiện đại, trẻ trung, dễ dùng trên cả desktop và mobile.
- Tối ưu SEO để khách hàng có thể tìm thấy sản phẩm qua Google.
- Thiết kế codebase rõ ràng, dễ chia component, dễ mở rộng tính năng bán hàng.

Trong giai đoạn đầu, website có thể hoạt động như một landing/catalog site: hiển thị danh mục, sản phẩm nổi bật, thông tin chi tiết sản phẩm, trang giới thiệu, trang liên hệ và trang phản hồi khách hàng.

Trong các giai đoạn sau, dự án có thể mở rộng thêm giỏ hàng, thanh toán, quản lý đơn hàng, tài khoản người dùng và trang quản trị.

## 2. Đối tượng người dùng

Website hướng đến:

- Khách hàng trẻ cần mua phụ kiện công nghệ tiện dụng, giá hợp lý.
- Người dùng văn phòng, học sinh, sinh viên cần các sản phẩm nhỏ gọn như quạt mini, sạc dự phòng, tai nghe, cáp sạc.
- Khách hàng tìm kiếm thông tin sản phẩm nhanh, rõ ràng trước khi liên hệ mua hàng.
- Chủ cửa hàng muốn có nền tảng dễ mở rộng thành website bán hàng hoàn chỉnh.

## 3. Công nghệ sử dụng

| Hạng mục | Công nghệ |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Routing | App Router |
| Component | React Component |
| State đơn giản | useState, useMemo |
| Form | React Hook Form |
| Icon | lucide-react |
| Image | next/image |
| SEO | Metadata API của Next.js |

## 4. Tính năng chính

### Trang chủ

Trang chủ là nơi tạo ấn tượng đầu tiên với khách hàng. Nội dung đề xuất:

- Hero section giới thiệu thương hiệu TechZone và nhóm sản phẩm chính.
- Danh mục sản phẩm nổi bật.
- Sản phẩm bán chạy hoặc sản phẩm được đề xuất.
- Lý do nên chọn TechZone.
- CTA dẫn khách hàng đến trang sản phẩm hoặc trang liên hệ.

### Trang sản phẩm

Trang sản phẩm hiển thị danh sách sản phẩm theo dạng lưới, hỗ trợ mở rộng thêm lọc và tìm kiếm.

Nội dung đề xuất:

- Danh sách sản phẩm.
- Bộ lọc theo danh mục.
- Bộ lọc theo khoảng giá.
- Sắp xếp theo giá, độ phổ biến hoặc sản phẩm mới.
- Trạng thái hết hàng hoặc còn hàng.

### Trang chi tiết sản phẩm

Trang chi tiết giúp khách hàng hiểu rõ sản phẩm trước khi mua.

Nội dung đề xuất:

- Hình ảnh sản phẩm.
- Tên sản phẩm.
- Giá bán.
- Giá khuyến mãi nếu có.
- Mô tả ngắn.
- Thông số kỹ thuật.
- Chính sách bảo hành, giao hàng.
- Sản phẩm liên quan.

### Trang giới thiệu

Trang giới thiệu trình bày câu chuyện thương hiệu, định hướng sản phẩm và cam kết với khách hàng.

Nội dung đề xuất:

- TechZone là ai.
- Nhóm sản phẩm TechZone cung cấp.
- Giá trị cốt lõi: tiện lợi, chính hãng, giá hợp lý, hỗ trợ nhanh.
- Cam kết chất lượng và dịch vụ.

### Trang liên hệ

Trang liên hệ giúp khách hàng gửi thông tin tư vấn hoặc đặt mua.

Nội dung đề xuất:

- Form liên hệ.
- Số điện thoại.
- Email.
- Địa chỉ cửa hàng nếu có.
- Liên kết mạng xã hội.

### Trang phản hồi

Trang phản hồi thu thập đánh giá từ khách hàng.

Nội dung đề xuất:

- Form gửi phản hồi.
- Danh sách phản hồi tiêu biểu.
- Điểm đánh giá hoặc mức độ hài lòng.

## 5. Cấu trúc thư mục đề xuất

```txt
techzone-web/
├── public/
│   ├── images/
│   │   ├── logo/
│   │   ├── products/
│   │   ├── banners/
│   │   └── icons/
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── products/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   │
│   │   └── feedback/
│   │       └── page.tsx
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── product/
│   │   └── form/
│   │
│   ├── constants/
│   ├── data/
│   ├── helpers/
│   ├── interfaces/
│   ├── types/
│   └── styles/
│
├── .env.example
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## 6. Vai trò từng thư mục

### public

Chứa tài nguyên tĩnh như logo, hình sản phẩm, banner, icon và favicon. Các file trong thư mục này có thể được truy cập trực tiếp từ root URL.

Ví dụ:

```txt
/images/products/mini-fan-01.jpg
/images/banners/home-banner.jpg
/images/logo/logo-techzone.svg
```

### src/app

Chứa các route chính của ứng dụng theo App Router của Next.js.

- `layout.tsx`: layout gốc, khai báo metadata mặc định, font, header và footer.
- `page.tsx`: trang chủ.
- `globals.css`: style toàn cục và Tailwind directives.
- `products/page.tsx`: trang danh sách sản phẩm.
- `products/[slug]/page.tsx`: trang chi tiết sản phẩm theo slug.
- `about/page.tsx`: trang giới thiệu.
- `contact/page.tsx`: trang liên hệ.
- `feedback/page.tsx`: trang phản hồi.

### src/components

Chứa các component dùng lại trong giao diện.

- `common`: component dùng chung như Container, Button, Logo, SectionTitle.
- `layout`: Header, Footer, Navbar, MobileMenu.
- `home`: các section riêng của trang chủ.
- `product`: component hiển thị và xử lý giao diện sản phẩm.
- `form`: form liên hệ và form phản hồi.

### src/constants

Chứa các hằng số dùng chung.

- `routes.ts`: khai báo đường dẫn.
- `menu.ts`: khai báo menu header/footer.
- `site.ts`: thông tin website như tên, mô tả, hotline, email.

### src/data

Chứa dữ liệu tĩnh trong giai đoạn đầu của dự án.

- `products.ts`: danh sách sản phẩm.
- `categories.ts`: danh sách danh mục.
- `feedbacks.ts`: phản hồi khách hàng.

Khi dự án mở rộng, thư mục này có thể được thay thế bằng API, CMS hoặc database.

### src/helpers

Chứa các hàm tiện ích thuần logic.

- `formatCurrency.ts`: định dạng tiền tệ VND.
- `formatDate.ts`: định dạng ngày tháng.
- `generateSlug.ts`: tạo slug SEO-friendly từ tên sản phẩm.

### src/interfaces và src/types

Chứa định nghĩa TypeScript giúp dữ liệu nhất quán.

- `interfaces`: thường dùng cho object shape mở rộng được.
- `types`: thường dùng cho union type, utility type hoặc alias.

### src/styles

Chứa cấu hình theme hoặc token thiết kế như màu sắc, spacing, border radius nếu cần tách khỏi Tailwind config.

## 7. Data model đề xuất

### Product

```ts
export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  price: number;
  salePrice?: number;
  thumbnail: string;
  images: string[];
  shortDescription: string;
  description: string;
  specifications?: ProductSpecification[];
  isFeatured?: boolean;
  isInStock: boolean;
  createdAt: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}
```

### Category

```ts
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}
```

### Feedback

```ts
export interface Feedback {
  id: string;
  customerName: string;
  rating: number;
  content: string;
  productName?: string;
  createdAt: string;
}
```

## 8. Quy ước đặt tên

### File và thư mục

- Component React dùng PascalCase: `ProductCard.tsx`, `HeroSection.tsx`.
- Helper dùng camelCase: `formatCurrency.ts`, `generateSlug.ts`.
- Route của Next.js dùng chữ thường: `products`, `about`, `contact`.
- Interface file dùng hậu tố `.interface.ts`: `product.interface.ts`.
- Type file dùng hậu tố `.type.ts`: `product.type.ts`.

### Component

Component nên rõ vai trò và dễ tái sử dụng.

Ví dụ:

```tsx
ProductCard
ProductGrid
ProductFilter
ContactForm
FeedbackForm
SectionTitle
```

### CSS class

Ưu tiên Tailwind CSS trực tiếp trong JSX. Nếu một nhóm class được dùng lặp lại nhiều lần, có thể tách thành component hoặc helper.

## 9. Định hướng giao diện

TechZone nên có cảm giác hiện đại, sáng, rõ ràng và dễ mua hàng.

Gợi ý phong cách:

- Màu chủ đạo: xanh công nghệ, xanh cyan hoặc xanh dương.
- Màu nhấn: cam, vàng hoặc xanh lá cho giá khuyến mãi và CTA.
- Nền: trắng hoặc xám rất nhạt.
- Font: sans-serif, dễ đọc.
- Card sản phẩm: gọn, rõ ảnh, rõ giá, có trạng thái còn hàng.
- Header: sticky hoặc cố định khi cuộn nếu cần.
- Mobile menu: đơn giản, dễ bấm.

Các khu vực quan trọng như giá, CTA và trạng thái sản phẩm nên có độ tương phản tốt để khách hàng dễ ra quyết định.

## 10. SEO

Dự án sử dụng Metadata API của Next.js để tối ưu SEO.

Metadata mặc định nên khai báo trong `src/app/layout.tsx`:

```ts
export const metadata = {
  title: {
    default: "TechZone - Phụ kiện công nghệ tiện ích",
    template: "%s | TechZone",
  },
  description:
    "TechZone cung cấp quạt mini, sạc dự phòng, cáp sạc, tai nghe và phụ kiện công nghệ tiện ích.",
};
```

Mỗi trang nên có title và description riêng:

- Trang chủ: giới thiệu tổng quan thương hiệu.
- Trang sản phẩm: nhấn mạnh danh mục sản phẩm công nghệ.
- Trang chi tiết: dùng tên sản phẩm, giá trị nổi bật và danh mục.
- Trang liên hệ: tối ưu cho nhu cầu tư vấn, đặt mua.

Slug sản phẩm nên ngắn, dễ đọc và có từ khóa chính.

Ví dụ:

```txt
/products/quat-mini-cam-tay-sac-usb
/products/sac-du-phong-10000mah
/products/cap-sac-nhanh-type-c
```

## 11. Form và validation

Dự án dùng React Hook Form cho form liên hệ và phản hồi.

### Contact form

Trường đề xuất:

- Họ và tên.
- Số điện thoại.
- Email.
- Sản phẩm quan tâm.
- Nội dung cần tư vấn.

Validation đề xuất:

- Họ và tên bắt buộc.
- Số điện thoại bắt buộc và đúng định dạng cơ bản.
- Email đúng định dạng nếu người dùng nhập.
- Nội dung tối thiểu 10 ký tự.

### Feedback form

Trường đề xuất:

- Tên khách hàng.
- Sản phẩm đã mua.
- Số sao đánh giá.
- Nội dung phản hồi.

Validation đề xuất:

- Tên khách hàng bắt buộc.
- Số sao từ 1 đến 5.
- Nội dung phản hồi tối thiểu 10 ký tự.

## 12. Component chính

### Header

Chức năng:

- Hiển thị logo.
- Hiển thị menu chính.
- Có nút mở mobile menu.
- Có thể thêm icon tìm kiếm hoặc giỏ hàng trong tương lai.

### Footer

Chức năng:

- Hiển thị thông tin TechZone.
- Hiển thị link nhanh.
- Hiển thị thông tin liên hệ.
- Hiển thị mạng xã hội nếu có.

### ProductCard

Chức năng:

- Hiển thị ảnh sản phẩm.
- Hiển thị tên sản phẩm.
- Hiển thị giá.
- Hiển thị giá khuyến mãi nếu có.
- Hiển thị trạng thái còn hàng.
- Dẫn đến trang chi tiết sản phẩm.

### ProductFilter

Chức năng:

- Lọc theo danh mục.
- Lọc theo khoảng giá.
- Lọc theo trạng thái hàng.
- Sắp xếp sản phẩm.

### ProductGallery

Chức năng:

- Hiển thị ảnh chính.
- Hiển thị thumbnail.
- Cho phép chọn ảnh khác trong gallery.

## 13. Luồng người dùng cơ bản

### Luồng xem sản phẩm

1. Người dùng vào trang chủ.
2. Người dùng xem danh mục hoặc sản phẩm nổi bật.
3. Người dùng bấm vào một sản phẩm.
4. Website mở trang chi tiết sản phẩm.
5. Người dùng xem thông tin, giá và chính sách.
6. Người dùng bấm liên hệ hoặc đặt mua.

### Luồng gửi liên hệ

1. Người dùng vào trang liên hệ.
2. Người dùng nhập thông tin.
3. Website validate form.
4. Nếu hợp lệ, form hiển thị trạng thái gửi thành công.
5. Dữ liệu có thể được gửi đến API trong giai đoạn mở rộng.

### Luồng gửi phản hồi

1. Người dùng vào trang phản hồi.
2. Người dùng nhập tên, đánh giá và nội dung.
3. Website validate dữ liệu.
4. Website hiển thị thông báo cảm ơn.

## 14. Hướng dẫn cài đặt

Cài dependency:

```bash
npm install
```

Chạy môi trường development:

```bash
npm run dev
```

Build production:

```bash
npm run build
```

Chạy bản production sau khi build:

```bash
npm start
```

Nếu dùng Yarn:

```bash
yarn install
yarn dev
yarn build
yarn start
```

## 15. Biến môi trường

File `.env.example` có thể khai báo trước các biến môi trường cho giai đoạn mở rộng:

```env
NEXT_PUBLIC_SITE_URL=https://techzone.vn
NEXT_PUBLIC_SITE_NAME=TechZone
NEXT_PUBLIC_CONTACT_EMAIL=support@techzone.vn
NEXT_PUBLIC_CONTACT_PHONE=0900000000
```

Khi có backend, có thể bổ sung:

```env
NEXT_PUBLIC_API_URL=https://api.techzone.vn
DATABASE_URL=
```

## 16. Roadmap phát triển

### Giai đoạn 1: Website giới thiệu sản phẩm

- Tạo layout chính.
- Tạo trang chủ.
- Tạo trang danh sách sản phẩm.
- Tạo trang chi tiết sản phẩm.
- Tạo trang giới thiệu.
- Tạo trang liên hệ.
- Tạo trang phản hồi.
- Dùng dữ liệu tĩnh trong `src/data`.

### Giai đoạn 2: Trải nghiệm mua hàng cơ bản

- Thêm giỏ hàng.
- Thêm nút thêm vào giỏ.
- Lưu giỏ hàng bằng localStorage.
- Tạo trang checkout đơn giản.
- Gửi đơn hàng qua form hoặc API.

### Giai đoạn 3: Backend và quản trị

- Kết nối database.
- Tạo API quản lý sản phẩm.
- Tạo API quản lý đơn hàng.
- Tạo API quản lý phản hồi.
- Tạo trang admin.
- Thêm đăng nhập cho admin.

### Giai đoạn 4: Tối ưu và mở rộng

- Tối ưu SEO nâng cao.
- Thêm sitemap.
- Thêm robots.txt.
- Thêm schema.org cho sản phẩm.
- Tối ưu ảnh.
- Theo dõi analytics.
- Tối ưu performance.

## 17. Checklist chất lượng

Trước khi deploy, nên kiểm tra:

- Giao diện responsive trên mobile, tablet và desktop.
- Không có lỗi TypeScript.
- Không có lỗi lint nghiêm trọng.
- Ảnh sản phẩm hiển thị đúng.
- Link điều hướng hoạt động đúng.
- Metadata của từng trang hợp lý.
- Form có validation.
- Nội dung tiếng Việt rõ ràng, không lỗi chính tả.
- Trang sản phẩm có slug thân thiện SEO.
- Website build production thành công.

## 18. Gợi ý nội dung thương hiệu

### Slogan

```txt
TechZone - Phụ kiện công nghệ cho cuộc sống linh hoạt hơn.
```

### Mô tả ngắn

```txt
TechZone cung cấp các sản phẩm công nghệ tiện ích như quạt mini, sạc dự phòng, cáp sạc, tai nghe và phụ kiện điện thoại với thiết kế hiện đại, dễ sử dụng và giá hợp lý.
```

### Cam kết

- Sản phẩm tiện dụng, phù hợp nhu cầu hằng ngày.
- Thông tin rõ ràng, dễ lựa chọn.
- Hỗ trợ tư vấn nhanh.
- Giá bán hợp lý.
- Dễ mở rộng chính sách bảo hành và giao hàng.

## 19. Quy ước Git

Gợi ý prefix commit:

```txt
feat: thêm tính năng mới
fix: sửa lỗi
docs: cập nhật tài liệu
style: chỉnh format hoặc giao diện không đổi logic
refactor: cải thiện code không đổi hành vi
chore: cập nhật cấu hình hoặc dependency
```

Ví dụ:

```txt
feat: add product listing page
docs: update techzone project readme
fix: correct product price format
```

## 20. Định hướng mở rộng

TechZone nên được thiết kế theo hướng module hóa ngay từ đầu. Dữ liệu sản phẩm ban đầu có thể nằm trong file TypeScript, nhưng các component nên được viết sao cho dễ chuyển sang API sau này.

Ví dụ:

- `ProductGrid` chỉ nhận `products` qua props.
- `ProductCard` không phụ thuộc trực tiếp vào data source.
- Trang chi tiết tìm sản phẩm theo `slug`.
- Helper format tiền tệ tách riêng.
- Interface sản phẩm được dùng thống nhất ở cả data, component và page.

Cách tổ chức này giúp dự án dễ chuyển từ website tĩnh sang hệ thống bán hàng thật mà không phải viết lại toàn bộ giao diện.
