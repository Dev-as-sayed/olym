export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
}

export interface NavLink {
  name: string;
  href: string;
  hasDropdown?: boolean;
  badge?: "sale" | "new" | "featured";
}

export interface TrustBadge {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
  color: string;
}
