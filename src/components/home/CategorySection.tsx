import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { categories } from "@/data/categories";

export function CategorySection() {
  return (
    <section className="bg-white py-16">
      <Container>
        <SectionTitle
          eyebrow="Danh mục"
          title="Sản phẩm dễ chọn, dễ dùng mỗi ngày"
          description="Các nhóm sản phẩm được chia rõ ràng để khách hàng tìm nhanh đúng món cần mua."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <Image src={category.image} alt={category.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-slate-950">{category.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
