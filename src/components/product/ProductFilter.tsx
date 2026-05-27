"use client";

import { SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductGrid } from "./ProductGrid";
import type { Category } from "@/interfaces/category.interface";
import type { Product } from "@/interfaces/product.interface";
import type { ProductSort } from "@/types/product.type";

interface ProductFilterProps {
  products: Product[];
  categories: Category[];
  initialCategoryId?: string;
}

export function ProductFilter({
  products,
  categories,
  initialCategoryId = "all",
}: ProductFilterProps) {
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [sort, setSort] = useState<ProductSort>("newest");
  const [inStockOnly, setInStockOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchCategory = categoryId === "all" || product.categoryId === categoryId;
      const matchStock = !inStockOnly || product.isInStock;
      return matchCategory && matchStock;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "price-asc") {
        return (a.salePrice ?? a.price) - (b.salePrice ?? b.price);
      }

      if (sort === "price-desc") {
        return (b.salePrice ?? b.price) - (a.salePrice ?? a.price);
      }

      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [categoryId, inStockOnly, products, sort]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[1fr_220px_180px] lg:items-end">
        <div>
          <label htmlFor="category" className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
            <SlidersHorizontal size={16} /> Danh mục
          </label>
          <select
            id="category"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          >
            <option value="all">Tất cả sản phẩm</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sort" className="mb-2 block text-sm font-semibold text-slate-800">
            Sắp xếp
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as ProductSort)}
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          >
            <option value="newest">Mới nhất</option>
            <option value="price-asc">Giá tăng dần</option>
            <option value="price-desc">Giá giảm dần</option>
          </select>
        </div>
        <label className="flex h-11 items-center gap-3 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => setInStockOnly(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
          />
          Chỉ còn hàng
        </label>
      </div>
      <ProductGrid products={filteredProducts} />
    </div>
  );
}
