import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { ProductGrid } from "@/components/product/ProductGrid";
import { routes } from "@/constants/routes";
import { products } from "@/data/products";

export function FeaturedProducts() {
  const featuredProducts = products.filter((product) => product.isFeatured).slice(0, 4);

  return (
    <section className="bg-slate-50 py-16">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow="Nổi bật"
            title="Sản phẩm đang được quan tâm"
            description="Những lựa chọn gọn, đẹp và hữu dụng cho học tập, làm việc và di chuyển."
          />
          <Button href={routes.products} variant="ghost">
            Xem tất cả
          </Button>
        </div>
        <div className="mt-10">
          <ProductGrid products={featuredProducts} />
        </div>
      </Container>
    </section>
  );
}
