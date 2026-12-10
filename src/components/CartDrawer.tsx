import React, { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  MapPin,
  CreditCard,
  Wallet,
} from 'lucide-react';
import { CartItem, Order, PaymentMethod, SavedAddress } from '../types/store';
import { formatINR } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  selectedAddress: SavedAddress;
  isPrimeMember: boolean;
  walletBalance: number;
  onOpenAddressModal: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: Order) => void;
  onViewOrders: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  selectedAddress,
  isPrimeMember,
  walletBalance,
  onOpenAddressModal,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onViewOrders,
}) => {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [iciciOffer, setIciciOffer] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const mrpTotal = items.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
  const catalogSavings = Math.max(0, mrpTotal - subtotal);
  const cashbackDiscount =
    iciciOffer && paymentMethod === 'Card' ? Math.round(subtotal * 0.05) : 0;
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee =
    subtotal === 0 || isPrimeMember || subtotal >= 499 ? 0 : 40;
  const grandTotal = Math.max(
    0,
    subtotal - cashbackDiscount - promoDiscount + deliveryFee
  );
  const cashbackEarned = Math.round(grandTotal * 0.05);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'SAVE10' || code === 'AMAZON10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Try code SAVE10 for an extra 10% off.');
    }
  };

  const handleConfirmOrder = () => {
    const order: Order = {
      id: `402-${Math.floor(1000000 + Math.random() * 8999999)}`,
      createdAt: new Date().toISOString(),
      items: [...items],
      subtotal,
      cashbackDiscount,
      promoDiscount,
      deliveryFee,
      total: grandTotal,
      cashbackEarned,
      paymentMethod,
      address: selectedAddress,
      estimatedDelivery: isPrimeMember
        ? 'FREE One-Day Prime Delivery Tomorrow'
        : 'Arriving Tomorrow by 9 PM',
      status: 'Confirmed',
    };

    setConfirmedOrder(order);
    setPromoApplied(false);
    setPromoCode('');
    onPlaceOrder(order);
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') setStep('bag');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Amazon Shopping Cart and Checkout"
      onClick={handleCloseDrawer}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-[#F3F4F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-[#232F3E] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to cart"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <h2 className="text-base font-bold">
                {step === 'bag' &&
                  `Shopping Cart (${items.reduce((a, i) => a + i.quantity, 0)})`}
                {step === 'checkout' && 'Checkout & Payment'}
                {step === 'confirmed' && 'Order Confirmed'}
              </h2>
              {step === 'bag' && items.length > 0 && (
                <p className="text-[11px] text-white/80">
                  Deliver to {selectedAddress.pincode} · {selectedAddress.city}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-4 pt-2">
              <div className="rounded-2xl bg-white p-5 shadow-xs">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-7 w-7 text-[#067D62]" />
                  <div>
                    <p className="font-mono text-xs font-bold text-[#007185]">
                      Order #{confirmedOrder.id}
                    </p>
                    <h3 className="text-lg font-bold text-[#0F1111]">
                      Order placed, thank you!
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#565959]">
                  Shipping to{' '}
                  <span className="font-semibold text-[#0F1111]">
                    {confirmedOrder.address.fullName}
                  </span>{' '}
                  ({confirmedOrder.address.line1},{' '}
                  {confirmedOrder.address.pincode}).{' '}
                  {confirmedOrder.estimatedDelivery}.
                </p>

                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#ECFDF5] px-3 py-2 text-xs font-semibold text-[#067D62]">
                  <Wallet className="h-4 w-4" />
                  <span>
                    +{formatINR(confirmedOrder.cashbackEarned)} Amazon Pay
                    cashback queued for your Wallet
                  </span>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-[#F3F4F6] pt-3 text-xs">
                  <div className="flex justify-between text-[#565959]">
                    <span>Payment Method</span>
                    <span className="font-semibold text-[#0F1111]">
                      {confirmedOrder.paymentMethod === 'COD'
                        ? 'Cash on Delivery'
                        : confirmedOrder.paymentMethod === 'AmazonPay'
                        ? 'Amazon Pay Balance'
                        : confirmedOrder.paymentMethod}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-[#0F1111]">
                    <span>Order Total</span>
                    <span className="font-mono tabular-nums">
                      {formatINR(confirmedOrder.total)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    handleCloseDrawer();
                    onViewOrders();
                  }}
                  className="h-11 flex-1 rounded-full bg-[#232F3E] text-xs font-bold text-white cursor-pointer"
                >
                  View in Your Orders
                </button>
                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="h-11 flex-1 rounded-full bg-[#FFD814] text-xs font-bold text-[#0F1111] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-8 text-center">
              <p className="text-base font-bold text-[#0F1111]">
                Your Amazon Cart is empty
              </p>
              <p className="mt-1.5 text-xs text-[#565959]">
                Shop today&apos;s deals across Levi&apos;s, Allen Solly, Fresh groceries, and electronics.
              </p>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-5 h-10 rounded-full bg-[#FFD814] px-6 text-xs font-bold text-[#0F1111] cursor-pointer"
              >
                Shop Today&apos;s Deals
              </button>
            </div>
          ) : step === 'bag' ? (
            <>
              {/* Address Strip */}
              <div className="flex items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 shadow-2xs text-xs">
                <div className="flex min-w-0 items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#007185]" />
                  <div className="truncate">
                    <span className="font-bold text-[#0F1111]">
                      Deliver to {selectedAddress.pincode}
                    </span>
                    <p className="truncate text-[#565959]">
                      {selectedAddress.line1}, {selectedAddress.city}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenAddressModal}
                  className="shrink-0 rounded-lg border border-[#D5D9D9] px-2.5 py-1.5 font-bold text-[#007185] cursor-pointer"
                >
                  Change
                </button>
              </div>

              {/* Cart Items */}
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3.5 rounded-xl bg-white p-3.5 shadow-2xs"
                >
                  <ProductVisual
                    name={item.name}
                    imageUrl={item.imageUrl}
                    customVisual={item.customVisual}
                    className="h-22 w-22 shrink-0 rounded-lg"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold text-[#565959]">
                          {item.brand}
                        </p>
                        <h3 className="text-xs font-bold text-[#0F1111] sm:text-sm">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-[#565959]">
                          {item.finish} · {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#9CA3AF] hover:text-[#CC0C39] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#D5D9D9] bg-[#F9FAFB]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#0F1111] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#0F1111] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-bold tabular-nums text-[#0F1111]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code */}
              <form
                onSubmit={handleApplyPromo}
                className="rounded-xl bg-white p-3.5 shadow-2xs"
              >
                <label className="block text-xs font-bold text-[#0F1111]">
                  Gift Card or Promo Code (Use SAVE10)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="SAVE10"
                    className="h-9 flex-1 rounded-lg border border-[#D5D9D9] px-3 font-mono text-xs uppercase"
                  />
                  <button
                    type="submit"
                    className="h-9 rounded-lg border border-[#D5D9D9] bg-white px-4 text-xs font-bold text-[#0F1111] hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-1.5 text-xs font-semibold text-[#067D62]">
                    SAVE10 applied! Saved {formatINR(promoDiscount)}.
                  </p>
                )}
                {promoError && (
                  <p className="mt-1.5 text-xs text-[#CC0C39]">{promoError}</p>
                )}
              </form>
            </>
          ) : (
            <div className="space-y-3">
              {/* Confirm Address Card */}
              <div className="rounded-xl bg-white p-4 shadow-2xs text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0F1111]">
                    Delivering to {selectedAddress.fullName}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenAddressModal}
                    className="font-bold text-[#007185] cursor-pointer"
                  >
                    Change
                  </button>
                </div>
                <p className="mt-1 text-[#565959]">
                  {selectedAddress.line1}, {selectedAddress.city} –{' '}
                  {selectedAddress.pincode}
                </p>
              </div>

              {/* Payment Method */}
              <div className="rounded-xl bg-white p-4 shadow-2xs space-y-3">
                <h3 className="text-xs font-bold uppercase text-[#565959]">
                  Select a payment method
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'UPI', label: 'Amazon Pay UPI' },
                      {
                        id: 'AmazonPay',
                        label: `Wallet (${formatINR(walletBalance)})`,
                      },
                      { id: 'Card', label: 'Amazon Pay ICICI Card' },
                      { id: 'COD', label: 'Cash on Delivery' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`h-10 rounded-xl border px-2 text-xs font-bold cursor-pointer ${
                        paymentMethod === m.id
                          ? 'border-[#007185] bg-[#F0F9FF] text-[#007185]'
                          : 'border-[#D5D9D9] bg-white text-[#374151]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'Card' && (
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#F3E8FF] p-2.5 text-xs text-[#581C87]">
                    <input
                      type="checkbox"
                      checked={iciciOffer}
                      onChange={(e) => setIciciOffer(e.target.checked)}
                      className="h-4 w-4 accent-[#6D28D9]"
                    />
                    <CreditCard className="h-4 w-4 shrink-0" />
                    <span className="font-semibold">
                      Unlimited 5% Cashback (-{formatINR(cashbackDiscount)})
                    </span>
                  </label>
                )}

                <p className="flex items-center gap-1.5 text-[11px] text-[#565959]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#067D62]" />
                  <span>100% Purchase Protection · Pay on Delivery available</span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Price Breakdown & CTA */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#E5E7EB] bg-white p-4">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#565959]">
                <span>MRP Total ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                <span className="font-mono tabular-nums text-[#0F1111]">
                  {formatINR(mrpTotal)}
                </span>
              </div>
              {catalogSavings > 0 && (
                <div className="flex justify-between text-[#067D62]">
                  <span>Savings</span>
                  <span className="font-mono tabular-nums">
                    -{formatINR(catalogSavings)}
                  </span>
                </div>
              )}
              {cashbackDiscount > 0 && (
                <div className="flex justify-between text-[#067D62]">
                  <span>Amazon Pay ICICI 5% Instant</span>
                  <span className="font-mono tabular-nums">
                    -{formatINR(cashbackDiscount)}
                  </span>
                </div>
              )}
              {promoDiscount > 0 && (
                <div className="flex justify-between text-[#067D62]">
                  <span>Promo (SAVE10)</span>
                  <span className="font-mono tabular-nums">
                    -{formatINR(promoDiscount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#565959]">
                <span>Delivery</span>
                <span className="font-mono font-semibold text-[#067D62]">
                  {deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F3F4F6] pt-2 text-sm font-bold text-[#0F1111]">
                <span>Order Total</span>
                <span className="font-mono tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-3 h-11 w-full rounded-full bg-[#FFD814] text-sm font-bold text-[#0F1111] hover:bg-[#F7CA00] cursor-pointer"
              >
                Proceed to Buy ({items.reduce((a, i) => a + i.quantity, 0)} items)
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmOrder}
                className="mt-3 h-11 w-full rounded-full bg-[#FFA41C] text-sm font-bold text-[#0F1111] hover:bg-[#F39300] cursor-pointer"
              >
                Place Your Order ({formatINR(grandTotal)})
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
