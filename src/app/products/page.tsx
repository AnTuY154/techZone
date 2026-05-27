import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { ProductFilter } from "@/components/product/ProductFilter";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Sản phẩm",
  description:
    "Khám phá quạt mini, sạc dự phòng, cáp sạc, tai nghe và phụ kiện công nghệ tiện ích tại TechZone.",
};

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const category = categories.some((item) => item.id === params.category)
    ? params.category
    : "all";

  return (
    <section className="bg-slate-50 py-14">
      <Container>
        <SectionTitle
          eyebrow="Catalog"
          title="Tất cả sản phẩm TechZone"
          description="Lọc theo danh mục, tình trạng hàng và sắp xếp theo nhu cầu mua sắm của bạn."
        />
        <div className="mt-10">
          <ProductFilter
            products={products}
            categories={categories}
            initialCategoryId={category}
          />
        </div>
      </Container>
    </section>
  );
}
