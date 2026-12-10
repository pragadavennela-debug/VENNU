export type ServiceMode = 'All' | 'Pay' | 'Now' | 'Fresh' | 'Bazaar' | 'Video';

export type Department =
  | 'For You'
  | 'Mobiles'
  | 'Fashion'
  | 'Electronics'
  | 'Home'
  | 'Daily Needs';

export type BottomTab = 'home' | 'you' | 'wallet' | 'cart' | 'menu' | 'alexa';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export type CustomVisualKey =
  | 'smartwatch'
  | 'keyboard'
  | 'trousers'
  | 'chelsea-boots'
  | 'smartphone'
  | 'jeans'
  | 'perfume'
  | 'bedding';

export interface ProductFinish {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  department: Exclude<Department, 'For You'>;
  subCategory: string;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  now9Mins: boolean;
  freshPick: boolean;
  bazaarDeal: boolean;
  primeEligible: boolean;
  codAvailable: boolean;
  tag?: string;
  dealBadge?: string;
  imageUrl?: string;
  customVisual?: CustomVisualKey;
  finishes: ProductFinish[];
  sizes: string[];
  sizeLabel: string;
  summary: string;
  specs: ProductSpec[];
  reviews: ProductReview[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  brand: string;
  department: Exclude<Department, 'For You'>;
  price: number;
  mrp: number;
  finish: string;
  size: string;
  quantity: number;
  imageUrl?: string;
  customVisual?: CustomVisualKey;
}

export type PaymentMethod = 'UPI' | 'AmazonPay' | 'Card' | 'COD';

export interface SavedAddress {
  id: string;
  label: 'HOME' | 'WORK' | 'OTHER';
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  pincode: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  cashbackDiscount: number;
  promoDiscount: number;
  deliveryFee: number;
  total: number;
  cashbackEarned: number;
  paymentMethod: PaymentMethod;
  address: SavedAddress;
  estimatedDelivery: string;
  status: 'Confirmed' | 'Packed' | 'Out for Delivery';
}

export interface WalletTransaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  type: 'credit' | 'debit';
  date: string;
}
