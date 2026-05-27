import { CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/common/Button";
import { routes } from "@/constants/routes";
import { formatCurrency } from "@/helpers/formatCurrency";
import type { Product } from "@/interfaces/product.interface";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const displayPrice = product.salePrice ?? product.price;

  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">TechZone Selection</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">{product.name}</h1>
      <p className="mt-4 text-base leading-7 text-slate-600">{product.description}</p>
      <div className="mt-6 flex flex-wrap items-end gap-3">
        <span className="text-3xl font-bold text-brand-700">{formatCurrency(displayPrice)}</span>
        {product.salePrice ? (
          <span className="text-lg text-slate-400 line-through">{formatCurrency(product.price)}</span>
        ) : null}
      </div>
      <div className="mt-6 grid gap-3 text-sm text-slate-700">
        <span className="inline-flex items-center gap-2">
          <CheckCircle2 size={18} className="text-emerald-600" />
          {product.isInStock ? "Còn hàng, sẵn sàng tư vấn" : "Tạm hết hàng, có thể đặt trước"}
        </span>
        <span className="inline-flex items-center gap-2">
          <Truck size={18} className="text-brand-700" />
          Giao nhanh nội thành, hỗ trợ toàn quốc
        </span>
        <span className="inline-flex items-center gap-2">
          <ShieldCheck size={18} className="text-brand-700" />
          Bảo hành theo chính sách từng sản phẩm
        </span>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href={routes.contact} variant="secondary">
          Liên hệ đặt mua
        </Button>
        <Button href={routes.products} variant="ghost">
          Xem sản phẩm khác
        </Button>
      </div>
      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-bold text-slate-950">Thông số kỹ thuật</h2>
        <dl className="mt-4 divide-y divide-slate-100">
          {product.specifications.map((item) => (
            <div key={item.label} className="grid grid-cols-[130px_1fr] gap-4 py-3 text-sm">
              <dt className="font-medium text-slate-500">{item.label}</dt>
              <dd className="text-slate-800">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
