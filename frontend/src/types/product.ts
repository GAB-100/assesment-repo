export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number | null;
  categoryId: string;
  sellerId: string;
  images: string[];
  stock: number;
  sku: string;
  status: string;
  featured: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  specifications: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface ProductsData {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface ProductWithReviews extends Product {
  reviews?: Review[];
}

export interface ProductQueryParams {
  category?: string;
  seller?: string;
  search?: string;
  featured?: string | boolean;
  minPrice?: number | string;
  maxPrice?: number | string;
  sort?: "price_asc" | "price_desc" | "rating" | "newest";
  page?: number | string;
  limit?: number | string;
}
