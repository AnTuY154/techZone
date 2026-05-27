export interface ProductSpecification {
  label: string;
  value: string;
}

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
  specifications: ProductSpecification[];
  isFeatured?: boolean;
  isInStock: boolean;
  createdAt: string;
}
