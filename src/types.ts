export type CategoryId =
  | 'all'
  | 'massage-guns'
  | 'neck-back'
  | 'eye-head'
  | 'foot-leg'
  | 'sleep-pillows';

export type CollectionTab = 'featured' | 'best-sellers' | 'new-arrivals';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  badge: string;
  isFlashDeal: boolean;
  collections: CollectionTab[];
  image: string | null;
  illustrationKey?: 'scalp-massager' | 'lumbar-wrap';
  variants: string[];
  description: string;
  materials: string;
  deliveryNote: string;
}

export interface CartItem {
  itemKey: string;
  productId: string;
  name: string;
  categoryLabel: string;
  price: number;
  originalPrice: number;
  quantity: number;
  variant: string;
  image: string | null;
  illustrationKey?: Product['illustrationKey'];
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  originalSubtotal: number;
  savings: number;
  couponCode: string | null;
  couponDiscount: number;
  shipping: number;
  freeShippingThreshold: number;
  total: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  status: string;
  estimatedDelivery: string;
  paymentMethod: 'card' | 'cod' | 'wallet';
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  items: CartItem[];
  totals: CartTotals;
}

export interface ProductReview {
  reviewId: string;
  productId: string;
  orderId: string;
  authorName: string;
  variant: string;
  rating: number;
  title: string;
  comment: string;
  photos: string[];
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface SessionBootstrap {
  sessionId: string;
  products: Product[];
  cart: CartItem[];
  totals: CartTotals;
  couponCode: string | null;
  wishlist: string[];
  orders: OrderRecord[];
  reviews: ProductReview[];
  newsletterEmail: string | null;
}
