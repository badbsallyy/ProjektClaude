export type Category = "Elektronik" | "Mode" | "Haushalt" | "Sport" | "Gaming";

export interface Deal {
  id: string;
  slug: string;
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  discount: number;
  imageUrl: string;
  category: Category;
  shopName: string;
  affiliateLink: string;
  expiryDate: string;
  isFeatured: boolean;
  rating: number;
  features?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  author: string;
  publishedDate: string;
  readTime: number;
  tags: string[];
}

export interface NavLink {
  name: string;
  href: string;
}

export interface CategoryFilter {
  name: string;
  value: Category | "all";
  count?: number;
}

export type SortOption = "newest" | "discount" | "expiring" | "price-low" | "price-high";

export interface SortConfig {
  label: string;
  value: SortOption;
}
