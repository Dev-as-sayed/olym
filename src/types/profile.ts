// types/profile.ts
export interface UserProfile {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  role: "USER" | "ADMIN";
  provider: "CREDENTIALS" | "GOOGLE" | "FACEBOOK";
  image: string | null;
  emailVerified: Date | null;
  createdAt: Date;
  updatedAt: Date;
  addresses: Address[];
  orders: OrderSummary[];
  reviews: ReviewSummary[];
  payments: PaymentSummary[];
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  division: string;
  district: string;
  area: string;
  address: string;
  createdAt: Date;
}

export interface OrderSummary {
  id: string;
  totalAmount: number;
  deliveryFee: number;
  paymentMethod: "BKASH" | "NAGAD" | "ROCKET" | "COD";
  paymentStatus: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
  orderStatus:
    | "PENDING"
    | "CONFIRMED"
    | "PROCESSING"
    | "SHIPPED"
    | "DELIVERED"
    | "CANCELLED";
  createdAt: Date;
  updatedAt: Date;
  address: Pick<Address, "fullName" | "phone" | "area" | "address">;
  items: OrderItem[];
  payment?: {
    id: string;
    provider: "BKASH" | "NAGAD" | "ROCKET" | "COD";
    status: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
    transactionId: string | null;
    createdAt: Date;
  };
  delivery?: {
    id: string;
    partner: "PATHAO" | "STEADFAST";
    trackingCode: string | null;
    status: string;
    createdAt: Date;
  };
}

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    discount: number;
    images: { url: string }[];
  };
}

export interface ReviewSummary {
  id: string;
  rating: number;
  comment: string | null;
  approved: boolean;
  createdAt: Date;
  product: {
    id: string;
    name: string;
    slug: string;
    images: { url: string }[];
  };
}

export interface PaymentSummary {
  id: string;
  provider: "BKASH" | "NAGAD" | "ROCKET" | "COD";
  amount: number;
  status: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
  transactionId: string | null;
  createdAt: Date;
  order: {
    id: string;
    orderStatus: string;
    totalAmount: number;
  };
}

export interface ProfileStatistics {
  totalOrders: number;
  totalSpent: number;
  pendingOrders: number;
  completedOrders: number;
  totalReviews: number;
  averageRating: number;
  recentOrder?: {
    id: string;
    orderStatus: string;
    totalAmount: number;
    createdAt: Date;
  };
  addressCount: number;
  orderChart: Array<{ date: Date; count: number }>;
  spendingByMonth: Array<{ month: string; amount: number }>;
}
