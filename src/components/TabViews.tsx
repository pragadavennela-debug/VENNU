import React from 'react';
import {
  Smartphone,
  Shirt,
  Laptop,
  Lamp,
  ShoppingBasket,
  Zap,
  BadgePercent,
  Tv,
  Wallet,
  MapPin,
  Heart,
  PackageCheck,
  ChevronRight,
  Truck,
  QrCode,
  Plus,
  Send,
  Receipt,
  Sparkles,
  Play,
  ArrowUpRight,
  ArrowDownLeft,
} from 'lucide-react';
import {
  Department,
  Order,
  Product,
  SavedAddress,
  ServiceMode,
  WalletTransaction,
} from '../types/store';
import { formatINR } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

/* 1. YOU VIEW (Profile, Prime, Orders, Wishlist, Address 531001) */
interface YouViewProps {
  selectedAddress: SavedAddress;
  onOpenAddressModal: () => void;
  isPrimeMember: boolean;
  onOpenPrimeModal: () => void;
  walletBalance: number;
  wishlistProducts: Product[];
  onOpenProduct: (product: Product) => void;
  orders: Order[];
  onBackToShop: () => void;
}

export const YouView: React.FC<YouViewProps> = ({
  selectedAddress,
  onOpenAddressModal,
  isPrimeMember,
  onOpenPrimeModal,
  walletBalance,
  wishlistProducts,
  onOpenProduct,
  orders,
  onBackToShop,
}) => {
  return (
    <section className="mx-auto max-w-[1320px] space-y-4 px-3 py-5 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs md:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#007185]">
                {isPrimeMember ? 'Amazon Prime Member' : 'Amazon Account'}
              </p>
              <h1 className="mt-0.5 text-lg font-bold text-[#0F1111]">
                Hello, {selectedAddress.fullName}
              </h1>
              <p className="text-xs text-[#565959]">
                +91 {selectedAddress.phone}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {!isPrimeMember && (
                <button
                  type="button"
                  onClick={onOpenPrimeModal}
                  className="h-9 rounded-full bg-[#00A8E1] px-4 text-xs font-bold text-white cursor-pointer"
                >
                  Join Prime
                </button>
              )}
              <button
                type="button"
                onClick={onBackToShop}
                className="h-9 rounded-full bg-[#FFD814] px-4 text-xs font-bold text-[#0F1111] cursor-pointer"
              >
                Keep Shopping
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F8FAFC] p-3.5 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#007185]" />
              <div>
                <p className="font-bold text-[#0F1111]">
                  Deliver to {selectedAddress.label} · {selectedAddress.pincode}
                </p>
                <p className="mt-0.5 text-[#565959]">
                  {selectedAddress.line1}, {selectedAddress.city}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenAddressModal}
              className="shrink-0 font-bold text-[#007185] hover:underline cursor-pointer"
            >
              Change
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#232F3E] to-[#37475A] p-5 text-white shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/85">
              Amazon Pay Balance
            </span>
            <Wallet className="h-5 w-5 text-[#FFD814]" />
          </div>
          <p className="mt-3 font-mono text-3xl font-bold tabular-nums">
            {formatINR(walletBalance)}
          </p>
          <p className="mt-2 text-xs text-white/80">
            5% unlimited cashback active on Amazon Pay ICICI Bank credit card.
          </p>
        </div>
      </div>

      {/* Your Lists / Wishlist */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
        <div className="mb-3 flex items-center gap-2">
          <Heart className="h-4 w-4 fill-[#CC0C39] text-[#CC0C39]" />
          <h2 className="text-sm font-bold text-[#0F1111]">
            Your Wish List ({wishlistProducts.length})
          </h2>
        </div>

        {wishlistProducts.length === 0 ? (
          <p className="text-xs text-[#565959]">
            Tap the heart icon on any product to save items for later.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {wishlistProducts.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenProduct(p)}
                className="overflow-hidden rounded-xl border border-[#E5E7EB] text-left hover:border-[#007185] cursor-pointer"
              >
                <ProductVisual
                  name={p.name}
                  imageUrl={p.imageUrl}
                  customVisual={p.customVisual}
                  className="aspect-[4/3] w-full"
                />
                <div className="p-2.5">
                  <p className="truncate text-xs font-semibold text-[#0F1111]">
                    {p.name}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-bold text-[#0F1111]">
                    {formatINR(p.price)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Your Orders */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
        <div className="mb-3 flex items-center gap-2">
          <PackageCheck className="h-4 w-4 text-[#007185]" />
          <h2 className="text-sm font-bold text-[#0F1111]">
            Your Orders ({orders.length})
          </h2>
        </div>

        {orders.length === 0 ? (
          <p className="text-xs text-[#565959]">
            You have no recent orders yet. Open Cart to check out your 3 ready items!
          </p>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl border border-[#E5E7EB] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F4F6] pb-2.5 text-xs">
                  <div>
                    <span className="font-mono font-bold text-[#007185]">
                      #{order.id}
                    </span>{' '}
                    <span className="text-[#565959]">
                      ·{' '}
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}{' '}
                      · {order.paymentMethod}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold text-[#067D62]">
                    <Truck className="h-3.5 w-3.5" />
                    {order.status}
                  </span>
                </div>

                <div className="mt-2.5 space-y-1 text-xs text-[#0F1111]">
                  {order.items.map((item) => (
                    <div key={item.key} className="flex justify-between gap-2">
                      <span className="truncate">
                        {item.name} ({item.finish}, {item.size}) × {item.quantity}
                      </span>
                      <span className="font-mono font-semibold tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F3F4F6] pt-2.5 text-xs">
                  <span className="text-[#565959]">
                    Deliver to {order.address.pincode}
                  </span>
                  <span className="font-mono font-bold text-[#0F1111]">
                    Total: {formatINR(order.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* 2. WALLET / AMAZON PAY VIEW */
interface WalletViewProps {
  balance: number;
  transactions: WalletTransaction[];
  onAddMoney: (amount: number) => void;
  onOpenQrModal: () => void;
  onPayBill: (label: string, amount: number) => void;
}

export const WalletView: React.FC<WalletViewProps> = ({
  balance,
  transactions,
  onAddMoney,
  onOpenQrModal,
  onPayBill,
}) => {
  return (
    <section className="mx-auto max-w-[1320px] space-y-4 px-3 py-5 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Amazon Pay Balance Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#232F3E] via-[#1E293B] to-[#0F172A] p-5 text-white shadow-md lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FFD814]">
              Amazon Pay UPI &amp; Wallet
            </span>
            <Wallet className="h-5 w-5 text-[#FFD814]" />
          </div>
          <p className="mt-3 text-xs text-white/75">Available Balance</p>
          <p className="mt-0.5 font-mono text-3xl font-bold tabular-nums">
            {formatINR(balance)}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onAddMoney(500)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FFD814] px-4 text-xs font-bold text-[#0F1111] hover:bg-[#F7CA00] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add ₹500</span>
            </button>
            <button
              type="button"
              onClick={() => onAddMoney(1000)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/15 px-4 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add ₹1,000</span>
            </button>
            <button
              type="button"
              onClick={onOpenQrModal}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#00A8E1] px-4 text-xs font-bold text-white hover:bg-[#0095C8] cursor-pointer"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>Scan &amp; Pay</span>
            </button>
          </div>
        </div>

        {/* Quick Pay & Bills */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs lg:col-span-7">
          <h1 className="text-base font-bold text-[#0F1111]">
            Quick UPI &amp; Bill Payments
          </h1>
          <p className="mt-0.5 text-xs text-[#565959]">
            Instant transfers &amp; utility recharges using Amazon Pay Balance
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <button
              type="button"
              onClick={onOpenQrModal}
              className="flex flex-col items-center gap-2 rounded-xl border border-[#E5E7EB] p-3.5 text-xs font-semibold text-[#0F1111] hover:border-[#007185] cursor-pointer"
            >
              <QrCode className="h-5 w-5 text-[#6D28D9]" />
              <span>Scan Any QR</span>
            </button>
            <button
              type="button"
              onClick={() => onPayBill('Mobile Prepaid Recharge', 299)}
              className="flex flex-col items-center gap-2 rounded-xl border border-[#E5E7EB] p-3.5 text-xs font-semibold text-[#0F1111] hover:border-[#007185] cursor-pointer"
            >
              <Smartphone className="h-5 w-5 text-[#0284C7]" />
              <span>Recharge ₹299</span>
            </button>
            <button
              type="button"
              onClick={() => onPayBill('Electricity Bill Pay', 650)}
              className="flex flex-col items-center gap-2 rounded-xl border border-[#E5E7EB] p-3.5 text-xs font-semibold text-[#0F1111] hover:border-[#007185] cursor-pointer"
            >
              <Receipt className="h-5 w-5 text-[#D97706]" />
              <span>Electricity ₹650</span>
            </button>
            <button
              type="button"
              onClick={() => onPayBill('Send Money UPI', 200)}
              className="flex flex-col items-center gap-2 rounded-xl border border-[#E5E7EB] p-3.5 text-xs font-semibold text-[#0F1111] hover:border-[#007185] cursor-pointer"
            >
              <Send className="h-5 w-5 text-[#059669]" />
              <span>Send ₹200</span>
            </button>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
        <h2 className="text-sm font-bold text-[#0F1111]">
          Recent Amazon Pay Transactions
        </h2>
        <div className="mt-3 divide-y divide-[#F3F4F6]">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between gap-3 py-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    tx.type === 'credit'
                      ? 'bg-[#ECFDF5] text-[#059669]'
                      : 'bg-[#FEF2F2] text-[#DC2626]'
                  }`}
                >
                  {tx.type === 'credit' ? (
                    <ArrowDownLeft className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </div>
                <div>
                  <p className="font-bold text-[#0F1111]">{tx.title}</p>
                  <p className="text-[#565959]">
                    {tx.subtitle} · {tx.date}
                  </p>
                </div>
              </div>
              <span
                className={`font-mono text-sm font-bold tabular-nums ${
                  tx.type === 'credit' ? 'text-[#059669]' : 'text-[#0F1111]'
                }`}
              >
                {tx.type === 'credit' ? '+' : '-'}
                {formatINR(tx.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* 3. MENU / ALL DEPARTMENTS VIEW */
interface MenuViewProps {
  products: Product[];
  onPickDepartment: (dept: Department, mode?: ServiceMode) => void;
  onOpenPrimeModal: () => void;
  onOpenQrModal: () => void;
}

export const MenuView: React.FC<MenuViewProps> = ({
  products,
  onPickDepartment,
  onOpenPrimeModal,
  onOpenQrModal,
}) => {
  const cards: {
    dept: Department;
    mode?: ServiceMode;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    accent: string;
  }[] = [
    {
      dept: 'Fashion',
      title: 'Fashion & Ultimate Sale',
      subtitle: "Levi's, Wrogn, Allen Solly & Nike deals",
      icon: Shirt,
      accent: 'bg-[#F3E8FF] text-[#7E22CE]',
    },
    {
      dept: 'Mobiles',
      title: 'Mobiles & 5G',
      subtitle: 'Samsung Galaxy A36 5G & top phones',
      icon: Smartphone,
      accent: 'bg-[#EFF6FF] text-[#1D4ED8]',
    },
    {
      dept: 'Electronics',
      title: 'Electronics & Smart TVs',
      subtitle: 'Sony ANC, QLED TVs, Watches & Keyboards',
      icon: Laptop,
      accent: 'bg-[#ECFDF5] text-[#047857]',
    },
    {
      dept: 'Home',
      title: 'Home & Living',
      subtitle: 'Solimo bedding, comforters & furnishings',
      icon: Lamp,
      accent: 'bg-[#FEFCE8] text-[#A16207]',
    },
    {
      dept: 'Daily Needs',
      mode: 'Fresh',
      title: 'Amazon Fresh',
      subtitle: 'Farm-fresh organic produce & daily needs',
      icon: ShoppingBasket,
      accent: 'bg-[#ECFDF5] text-[#15803D]',
    },
    {
      dept: 'For You',
      mode: 'Now',
      title: '9 mins Now',
      subtitle: 'Ultra-fast 9-minute essentials delivery',
      icon: Zap,
      accent: 'bg-[#E0F2FE] text-[#0284C7]',
    },
    {
      dept: 'For You',
      mode: 'Bazaar',
      title: 'Amazon Bazaar',
      subtitle: 'Crazy Prices under ₹999 every day',
      icon: BadgePercent,
      accent: 'bg-[#FEF2F2] text-[#DC2626]',
    },
    {
      dept: 'For You',
      mode: 'Video',
      title: 'Prime Video',
      subtitle: 'Watch originals & shop featured gear',
      icon: Tv,
      accent: 'bg-[#EFF6FF] text-[#0073E6]',
    },
  ];

  return (
    <section className="mx-auto max-w-[1320px] space-y-4 px-3 py-5 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-[#0F1111] sm:text-xl">
            Shop by Department &amp; Programs
          </h1>
          <p className="text-xs text-[#565959]">
            Explore {products.length} curated items across Amazon India
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenQrModal}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D5D9D9] bg-white px-3.5 text-xs font-semibold text-[#0F1111] cursor-pointer"
          >
            <QrCode className="h-3.5 w-3.5" />
            <span>Scan UPI</span>
          </button>
          <button
            type="button"
            onClick={onOpenPrimeModal}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#00A8E1] px-3.5 text-xs font-bold text-white cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Prime Benefits</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.title}
              type="button"
              onClick={() => onPickDepartment(c.dept, c.mode ?? 'All')}
              className="flex items-center gap-3.5 rounded-2xl border border-[#E5E7EB] bg-white p-4 text-left shadow-2xs transition-all hover:border-[#007185] hover:shadow-sm cursor-pointer"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${c.accent}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-bold text-[#0F1111]">{c.title}</h2>
                <p className="mt-0.5 line-clamp-2 text-xs text-[#565959]">
                  {c.subtitle}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
            </button>
          );
        })}
      </div>
    </section>
  );
};

/* 4. PRIME VIDEO & SHOPPABLE SPOTLIGHTS */
interface VideoViewProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onBackHome: () => void;
}

export const VideoView: React.FC<VideoViewProps> = ({
  products,
  onOpenProduct,
  onQuickAdd,
  onBackHome,
}) => {
  const featured = products.filter((p) =>
    ['amz-ele-02', 'amz-ele-01', 'amz-fash-01', 'amz-mob-01'].includes(p.id)
  );

  return (
    <section className="mx-auto max-w-[1320px] space-y-4 px-3 py-5 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#0284C7] p-5 text-white">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            prime video · Watch &amp; Shop
          </p>
          <h1 className="mt-1 text-xl font-extrabold">
            Cinema-Grade TVs, Audio &amp; Featured Looks
          </h1>
          <p className="mt-1 text-xs text-white/80">
            Stream included with Amazon Prime and shop featured gear directly.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="h-9 rounded-full bg-white px-4 text-xs font-bold text-[#0F1111] cursor-pointer"
        >
          Back to Store
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs"
          >
            <div>
              <div className="relative">
                <ProductVisual
                  name={item.name}
                  imageUrl={item.imageUrl}
                  customVisual={item.customVisual}
                  className="aspect-[4/3] w-full"
                />
                <button
                  type="button"
                  onClick={() => onOpenProduct(item)}
                  aria-label={`Preview ${item.name}`}
                  className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors hover:bg-black/25 cursor-pointer"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#0073E6] shadow-md">
                    <Play className="ml-0.5 h-5 w-5 fill-[#0073E6]" />
                  </span>
                </button>
              </div>
              <div className="p-3.5">
                <p className="text-[11px] font-bold text-[#007185]">
                  {item.brand} · {item.department}
                </p>
                <h2 className="mt-1 text-sm font-bold text-[#0F1111]">
                  {item.name}
                </h2>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[#F3F4F6] px-3.5 py-3">
              <span className="font-mono text-sm font-bold tabular-nums text-[#0F1111]">
                {formatINR(item.price)}
              </span>
              <button
                type="button"
                onClick={() => onQuickAdd(item)}
                className="h-9 rounded-full bg-[#FFD814] px-4 text-xs font-bold text-[#0F1111] hover:bg-[#F7CA00] cursor-pointer"
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
