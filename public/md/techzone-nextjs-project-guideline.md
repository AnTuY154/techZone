# TechZone Website — Next.js Project Standard

## 1. Tổng quan dự án

**TechZone** là website giới thiệu và bán các sản phẩm công nghệ điện tử như:

- Quạt mini
- Sạc dự phòng
- Cáp sạc
- Tai nghe
- Phụ kiện điện thoại
- Đồ công nghệ tiện ích

Mục tiêu website:

- Giao diện hiện đại, trẻ trung, dễ tiếp cận.
- Tối ưu SEO để khách hàng tìm kiếm sản phẩm trên Google.
- Dễ mở rộng thành website bán hàng đầy đủ.
- Code rõ ràng, dễ bảo trì, dễ chia component.

---

## 2. Công nghệ sử dụng

| Hạng mục | Công nghệ |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Routing | App Router |
| Component | React Component |
| State đơn giản | useState / useMemo |
| Form | React Hook Form |
| Icon | lucide-react |
| Image | next/image |
| SEO | Metadata API của Next.js |

---

## 3. Cấu trúc thư mục đề xuất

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
│   │   │   ├── Container.tsx
│   │   │   ├── SectionTitle.tsx
│   │   │   ├── Button.tsx
│   │   │   └── Logo.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── MobileMenu.tsx
│   │   │
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── CategorySection.tsx
│   │   │   ├── FeaturedProducts.tsx
│   │   │   ├── WhyChooseUs.tsx
│   │   │   └── CTASection.tsx
│   │   │
│   │   ├── product/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGrid.tsx
│   │   │   ├── ProductGallery.tsx
│   │   │   ├── ProductInfo.tsx
│   │   │   └── ProductFilter.tsx
│   │   │
│   │   └── form/
│   │       ├── ContactForm.tsx
│   │       └── FeedbackForm.tsx
│   │
│   ├── constants/
│   │   ├── routes.ts
│   │   ├── menu.ts
│   │   └── site.ts
│   │
│   ├── data/
│   │   ├── products.ts
│   │   ├── categories.ts
│   │   └── feedbacks.ts
│   │
│   ├── helpers/
│   │   ├── formatCurrency.ts
│   │   ├── formatDate.ts
│   │   └── generateSlug.ts
│   │
│   ├── interfaces/
│   │   ├── product.interface.ts
│   │   ├── category.interface.ts
│   │   ├── feedback.interface.ts
│   │   └── common.interface.ts
│   │
│   ├── types/
│   │   ├── product.type.ts
│   │   └── common.type.ts
│   │
│   └── styles/
│       └── theme.ts
│
├── .env.example
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 4. Quy chuẩn đặt tên

### 4.1. Component

Component dùng **PascalCase**.

```txt
ProductCard.tsx
HeroSection.tsx
ContactForm.tsx
FeaturedProducts.tsx
```

### 4.2. Helper function

Helper dùng **camelCase**.

```txt
formatCurrency.ts
generateSlug.ts
formatDate.ts
```

### 4.3. Interface

Interface đặt trong thư mục `interfaces`.

```txt
product.interface.ts
category.interface.ts
feedback.interface.ts
```

Ví dụ:

```ts
export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  imageUrl: string;
  categoryId: string;
  description: string;
  isFeatured?: boolean;
}
```

### 4.4. Type

Type đặt trong thư mục `types`.

```ts
export type ProductStatus = 'active' | 'inactive' | 'sold_out';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';
```

---

## 5. Quy chuẩn chia component

### 5.1. `components/common`

Chứa component dùng lại nhiều nơi.

```txt
Button.tsx
Container.tsx
Logo.tsx
SectionTitle.tsx
```

Ví dụ:

```tsx
interface SectionTitleProps {
  title: string;
  description?: string;
}

export default function SectionTitle({ title, description }: SectionTitleProps) {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
      {description && (
        <p className="mt-3 text-slate-600">{description}</p>
      )}
    </div>
  );
}
```

---

### 5.2. `components/layout`

Chứa các phần layout chính của website.

```txt
Header.tsx
Footer.tsx
Navbar.tsx
MobileMenu.tsx
```

Dùng cho:

- Header toàn trang
- Footer toàn trang
- Menu desktop
- Menu mobile

---

### 5.3. `components/home`

Chứa component riêng cho trang chủ.

```txt
HeroSection.tsx
CategorySection.tsx
FeaturedProducts.tsx
WhyChooseUs.tsx
CTASection.tsx
```

Trang chủ nên có các section:

1. Hero giới thiệu TechZone
2. Danh mục sản phẩm
3. Sản phẩm nổi bật
4. Lý do chọn TechZone
5. CTA liên hệ / mua hàng

---

### 5.4. `components/product`

Chứa component liên quan đến sản phẩm.

```txt
ProductCard.tsx
ProductGrid.tsx
ProductGallery.tsx
ProductInfo.tsx
ProductFilter.tsx
```

---

## 6. Cấu trúc route chính

```txt
/                  Trang chủ
/products          Danh sách sản phẩm
/products/[slug]   Chi tiết sản phẩm
/about             Giới thiệu TechZone
/contact           Liên hệ
/feedback          Khách hàng đánh giá
```

---

## 7. Interface chính

### 7.1. Product

```ts
export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  oldPrice?: number;
  imageUrl: string;
  images?: string[];
  categoryId: string;
  shortDescription: string;
  description: string;
  specifications?: ProductSpecification[];
  isFeatured?: boolean;
  status: ProductStatus;
}
```

### 7.2. ProductSpecification

```ts
export interface ProductSpecification {
  label: string;
  value: string;
}
```

### 7.3. Category

```ts
export interface Category {
  id: string;
  name: string;
  slug: string;
  iconUrl?: string;
  description?: string;
}
```

### 7.4. Feedback

```ts
export interface Feedback {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  avatarUrl?: string;
  createdAt: string;
}
```

---

## 8. Data mẫu

### `src/data/categories.ts`

```ts
import { Category } from '@/interfaces/category.interface';

export const categories: Category[] = [
  {
    id: 'mini-fan',
    name: 'Quạt mini',
    slug: 'quat-mini',
    description: 'Các mẫu quạt mini tiện lợi, nhỏ gọn, phù hợp đi học, đi làm.',
  },
  {
    id: 'power-bank',
    name: 'Sạc dự phòng',
    slug: 'sac-du-phong',
    description: 'Sạc dự phòng dung lượng cao, thiết kế hiện đại.',
  },
  {
    id: 'accessories',
    name: 'Phụ kiện',
    slug: 'phu-kien',
    description: 'Cáp sạc, tai nghe, giá đỡ điện thoại và nhiều phụ kiện khác.',
  },
];
```

### `src/data/products.ts`

```ts
import { Product } from '@/interfaces/product.interface';

export const products: Product[] = [
  {
    id: 'p001',
    name: 'Quạt mini cầm tay TechZone F1',
    slug: 'quat-mini-cam-tay-techzone-f1',
    price: 159000,
    oldPrice: 199000,
    imageUrl: '/images/products/mini-fan-f1.png',
    categoryId: 'mini-fan',
    shortDescription: 'Quạt mini nhỏ gọn, pin lâu, phù hợp mang theo hằng ngày.',
    description: 'Sản phẩm quạt mini thiết kế hiện đại, có nhiều cấp độ gió.',
    isFeatured: true,
    status: 'active',
  },
];
```

---

## 9. Helper dùng chung

### `formatCurrency.ts`

```ts
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(value);
}
```

### `generateSlug.ts`

```ts
export function generateSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}
```

---

## 10. Tailwind CSS guideline

### 10.1. Màu thương hiệu

Nên dùng các màu chính:

```ts
export const brandColors = {
  navy: '#0F172A',
  blue: '#0EA5E9',
  cyan: '#22D3EE',
  white: '#FFFFFF',
  gray: '#64748B',
};
```

### 10.2. Style tổng thể

- Background chính: trắng hoặc navy rất đậm.
- Màu nhấn: xanh điện / cyan.
- Font: hiện đại, rõ ràng.
- Card sản phẩm bo góc lớn.
- Nút CTA nổi bật.
- Giao diện mobile-first.

Ví dụ class Tailwind:

```tsx
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
  Product Card
</div>
```

---

## 11. SEO chuẩn Next.js

Mỗi page nên có metadata riêng.

Ví dụ `src/app/page.tsx`:

```ts
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TechZone - Đồ công nghệ tiện ích cho giới trẻ',
  description:
    'TechZone chuyên cung cấp quạt mini, sạc dự phòng, phụ kiện điện thoại và các sản phẩm công nghệ tiện ích hiện đại.',
};
```

Trang chi tiết sản phẩm nên có:

```ts
export async function generateMetadata({ params }: ProductDetailPageProps) {
  const product = getProductBySlug(params.slug);

  return {
    title: `${product.name} | TechZone`,
    description: product.shortDescription,
  };
}
```

---

## 12. Quy chuẩn import

Ưu tiên dùng alias `@`.

```ts
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { Product } from '@/interfaces/product.interface';
import { formatCurrency } from '@/helpers/formatCurrency';
```

Không nên dùng import quá dài:

```ts
import ProductCard from '../../../components/product/ProductCard';
```

---

## 13. Quy chuẩn component props

Nên tạo interface props rõ ràng.

```tsx
import { Product } from '@/interfaces/product.interface';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-2xl border bg-white p-4 shadow-sm">
      <img src={product.imageUrl} alt={product.name} />
      <h3 className="mt-4 text-lg font-semibold">{product.name}</h3>
      <p className="text-sm text-slate-600">{product.shortDescription}</p>
    </article>
  );
}
```

---

## 14. Trang cần xây dựng

### 14.1. Home page

File:

```txt
src/app/page.tsx
```

Section:

- HeroSection
- CategorySection
- FeaturedProducts
- WhyChooseUs
- CTASection

---

### 14.2. Product list page

File:

```txt
src/app/products/page.tsx
```

Chức năng:

- Hiển thị danh sách sản phẩm
- Filter theo danh mục
- Search theo tên sản phẩm
- Sort theo giá / mới nhất

---

### 14.3. Product detail page

File:

```txt
src/app/products/[slug]/page.tsx
```

Nội dung:

- Ảnh sản phẩm
- Tên sản phẩm
- Giá
- Mô tả ngắn
- Thông số kỹ thuật
- Nút liên hệ mua hàng
- Sản phẩm liên quan

---

### 14.4. About page

File:

```txt
src/app/about/page.tsx
```

Nội dung:

- Giới thiệu TechZone
- Tầm nhìn
- Cam kết
- Giá trị thương hiệu

---

### 14.5. Contact page

File:

```txt
src/app/contact/page.tsx
```

Nội dung:

- Số điện thoại
- Facebook
- TikTok Shop
- Địa chỉ nếu có
- Form liên hệ

---

### 14.6. Feedback page

File:

```txt
src/app/feedback/page.tsx
```

Nội dung:

- Danh sách feedback khách hàng
- Form gửi feedback
- Rating sản phẩm / dịch vụ

---

## 15. Checklist code chuẩn

Trước khi hoàn thành task, cần kiểm tra:

- [ ] Component đã tách nhỏ chưa?
- [ ] Interface đã đặt trong `interfaces/` chưa?
- [ ] Type dùng chung đã đặt trong `types/` chưa?
- [ ] Helper dùng chung đã đặt trong `helpers/` chưa?
- [ ] Không hard-code dữ liệu quá nhiều trong component.
- [ ] Có dùng `next/image` cho ảnh chính.
- [ ] Có metadata SEO cho từng page.
- [ ] Giao diện responsive mobile/tablet/desktop.
- [ ] Button CTA rõ ràng.
- [ ] Màu sắc đúng brand TechZone.
- [ ] Code không bị lặp logic.

---

## 16. Quy chuẩn UI cho TechZone

Phong cách thiết kế:

- Hiện đại
- Tối giản
- Trẻ trung
- Công nghệ
- Dễ mua hàng

Gợi ý UI:

- Hero dùng background gradient xanh đen.
- Card sản phẩm nền trắng, bo góc lớn.
- Icon sản phẩm đơn giản.
- Nút chính màu xanh điện.
- Font rõ, dễ đọc.
- Mobile ưu tiên trước.

Ví dụ button:

```tsx
<button className="rounded-full bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600">
  Xem sản phẩm
</button>
```

---

## 17. Prompt cho Codex / AI Coding Agent

```txt
Bạn là senior Next.js developer.

Hãy xây dựng website TechZone theo file guideline này.

Yêu cầu:
- Sử dụng Next.js App Router.
- Sử dụng TypeScript.
- Sử dụng Tailwind CSS.
- Chia component theo đúng thư mục.
- Interface đặt trong src/interfaces.
- Type dùng chung đặt trong src/types.
- Helper function đặt trong src/helpers.
- Data mock đặt trong src/data.
- Không viết toàn bộ UI trong một file page.tsx.
- Mỗi section nên tách thành component riêng.
- Giao diện hiện đại, tối giản, phù hợp cửa hàng công nghệ điện tử.
- Website cần responsive tốt trên mobile.
- Có metadata SEO cho các page chính.
- Tên thương hiệu là TechZone.
- Sản phẩm chính gồm quạt mini, sạc dự phòng, cáp sạc, tai nghe, phụ kiện công nghệ.
```
