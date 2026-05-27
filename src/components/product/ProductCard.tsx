import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, PackageX } from "lucide-react";
import { formatCurrency } from "@/helpers/formatCurrency";
import type { Product } from "@/interfaces/product.interface";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const displayPrice = product.salePrice ?? product.price;

  return (
    <article className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          <Image
            src={product.thumbnail}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
          {product.salePrice ? (
            <span className="absolute left-3 top-3 rounded-md bg-accent-500 px-2.5 py-1 text-xs font-bold text-white">
              Sale
            </span>
          ) : null}
        </div>
      </Link>
      <div className="p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-medium">
          {product.isInStock ? (
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <BadgeCheck size={14} /> Còn hàng
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-slate-500">
              <PackageX size={14} /> Tạm hết
            </span>
          )}
        </div>
        <Link href={`/products/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-12 text-base font-semibold text-slate-950 hover:text-brand-700">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-600">
          {product.shortDescription}
        </p>
        <div className="mt-4 flex items-end gap-2">
          <span className="text-lg font-bold text-brand-700">{formatCurrency(displayPrice)}</span>
          {product.salePrice ? (
            <span className="text-sm text-slate-400 line-through">{formatCurrency(product.price)}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
