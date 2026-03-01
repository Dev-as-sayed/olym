export type ProductStatus = "ACTIVE" | "OUT_OF_STOCK" | "DRAFT";

export interface ProductImage {
  id: string;
  url: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount: number;
  stock: number;
  status: ProductStatus;
  category: Category;
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductRequest {
  name: string;
  slug: string;
  description: string;
  price: number;
  discount?: number;
  stock: number;
  categoryId: string;
  images?: string[];
}
