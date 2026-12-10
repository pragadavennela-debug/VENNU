import React, { useEffect, useState } from 'react';
import {
  X,
  Star,
  MapPin,
  CheckCircle2,
  Truck,
  ShieldCheck,
  Heart,
  Ruler,
  Zap,
} from 'lucide-react';
import { Product } from '../types/store';
import { formatINR, getDiscountPercent } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  defaultPincode: string;
  onClose: () => void;
  isSaved: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (product: Product, finish: string, size: string) => void;
  onBuyNow: (product: Product, finish: string, size: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  defaultPincode,
  onClose,
  isSaved,
  onToggleWishlist,
  onAddToBag,
  onBuyNow,
}) => {
  const [selectedFinish, setSelectedFinish] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [pincode, setPincode] = useState(defaultPincode);
  const [pincodeStatus, setPincodeStatus] = useState<{
    valid: boolean;
    message: string;
    eta: string;
  } | null>(null);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedFinish(product.finishes[0]?.name ?? 'Standard');
      setSelectedSize(product.sizes[0] ?? 'Standard');
      setPincode(defaultPincode);
      setShowSizeGuide(false);
      setPincodeStatus({
        valid: true,
        message: product.codAvailable
          ? `Delivering to ${defaultPincode} · Pay on Delivery & 10-Day Returns`
          : `Delivering to ${defaultPincode} · Free Insured Delivery`,
        eta: product.now9Mins
          ? '9 mins Now / Same-Day Express Eligible'
          : 'FREE Prime delivery Tomorrow',
      });
    }
  }, [product, defaultPincode]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const discount = getDiscountPercent(product.price, product.mrp);

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setPincodeStatus({
        valid: false,
        message: 'Enter a valid 6-digit pincode (e.g. 531001, 530026).',
        eta: '',
      });
      return;
    }

    setPincodeStatus({
      valid: true,
      message: product.codAvailable
        ? `Serviceable for ${cleaned} · Cash on Delivery & Free Returns`
        : `Serviceable for ${cleaned} · Insured Prepaid Dispatch`,
      eta: product.now9Mins ? 'Delivery in 9 mins – 2 hrs' : 'FREE Delivery Tomorrow',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-[#F8FAFC] shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product view"
          className="sticky top-3 float-right z-10 mr-3 mt-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#0F1111] shadow-xs hover:bg-[#F3F4F6] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 gap-6 p-4 sm:p-7 lg:grid-cols-12">
          {/* Left Visual & Specs */}
          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-[#EAECF0] bg-white">
              <ProductVisual
                name={product.name}
                imageUrl={product.imageUrl}
                customVisual={product.customVisual}
                className="aspect-[4/3] w-full"
              />
            </div>

            <div className="rounded-2xl border border-[#EAECF0] bg-white p-4">
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#565959]">
                Product Details
              </h3>
              <dl className="mt-2.5 divide-y divide-[#F3F4F6] text-xs">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-3 gap-3 py-2"
                  >
                    <dt className="font-semibold text-[#565959]">
                      {spec.label}
                    </dt>
                    <dd className="col-span-2 text-[#0F1111]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Purchase Module */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-[#EAECF0] bg-white p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#007185]">
                <span>Visit the {product.brand} Store</span>
                {product.now9Mins && (
                  <span className="inline-flex items-center gap-1 rounded bg-[#E0F2FE] px-1.5 py-0.5 text-[10px] font-bold text-[#0284C7]">
                    <Zap className="h-3 w-3 fill-[#0284C7]" /> 9 mins Now
                  </span>
                )}
              </div>

              <h2
                id="pdp-title"
                className="mt-1.5 text-lg font-bold leading-snug text-[#0F1111] sm:text-2xl"
              >
                {product.name}
              </h2>

              <div className="mt-2.5 flex items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-0.5 font-bold text-[#0F1111] tabular-nums">
                  {product.rating.toFixed(1)}
                  <Star className="h-3.5 w-3.5 fill-[#FFA41C] text-[#FFA41C]" />
                </span>
                <span className="text-[#007185] tabular-nums">
                  {product.reviewCount.toLocaleString('en-IN')} ratings
                </span>
                {product.primeEligible && (
                  <span className="font-extrabold text-[#00A8E1]">prime</span>
                )}
              </div>

              <div className="mt-4 border-y border-[#F3F4F6] py-3.5">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  {discount > 0 && (
                    <span className="text-xl font-medium text-[#CC0C39] tabular-nums">
                      -{discount}%
                    </span>
                  )}
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#0F1111]">
                    {formatINR(product.price)}
                  </span>
                  {discount > 0 && (
                    <span className="font-mono text-xs tabular-nums text-[#565959] line-through">
                      M.R.P.: {formatINR(product.mrp)}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-medium text-[#6D28D9]">
                  Unlimited 5% cashback with Amazon Pay ICICI Bank credit card
                </p>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#374151]">
                {product.summary}
              </p>

              {/* Finishes */}
              <div className="mt-4 space-y-2">
                <p className="text-xs font-bold text-[#0F1111]">
                  Colour:{' '}
                  <span className="font-normal text-[#565959]">
                    {selectedFinish}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.finishes.map((f) => (
                    <button
                      key={f.name}
                      type="button"
                      onClick={() => setSelectedFinish(f.name)}
                      className={`inline-flex h-9 items-center gap-2 rounded-xl border px-3 text-xs font-semibold cursor-pointer ${
                        selectedFinish === f.name
                          ? 'border-[#007185] bg-[#F0F9FF] text-[#007185]'
                          : 'border-[#D5D9D9] bg-white text-[#374151]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: f.hex }}
                      />
                      <span>{f.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0F1111]">
                    {product.sizeLabel}
                  </span>
                  {product.department === 'Fashion' && (
                    <button
                      type="button"
                      onClick={() => setShowSizeGuide((v) => !v)}
                      className="inline-flex items-center gap-1 font-semibold text-[#007185] cursor-pointer"
                    >
                      <Ruler className="h-3.5 w-3.5" />
                      <span>Size Chart</span>
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-9 min-w-[3rem] rounded-xl border px-3 text-xs font-bold cursor-pointer ${
                        selectedSize === size
                          ? 'border-[#007185] bg-[#232F3E] text-white'
                          : 'border-[#D5D9D9] bg-white text-[#0F1111]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                {showSizeGuide && (
                  <p className="rounded-xl bg-[#F8FAFC] p-3 text-xs text-[#4B5563]">
                    Standard India Fit: S (38&quot;), M (40&quot;), L (42&quot;), XL (44&quot;). Jeans waist in inches (28–36).
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onAddToBag(product, selectedFinish, selectedSize)
                  }
                  className="h-11 flex-1 rounded-full bg-[#FFD814] text-sm font-bold text-[#0F1111] hover:bg-[#F7CA00] cursor-pointer"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onBuyNow(product, selectedFinish, selectedSize)
                  }
                  className="h-11 flex-1 rounded-full bg-[#FFA41C] text-sm font-bold text-[#0F1111] hover:bg-[#F39300] cursor-pointer"
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5D9D9] bg-white cursor-pointer"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isSaved
                        ? 'fill-[#CC0C39] text-[#CC0C39]'
                        : 'text-[#6B7280]'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Pincode Checker */}
            <div className="rounded-2xl border border-[#EAECF0] bg-white p-4">
              <form
                onSubmit={handleCheckPincode}
                className="flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F1111]">
                  <MapPin className="h-4 w-4 text-[#007185]" />
                  <span>Delivery Check</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="h-9 w-28 rounded-lg border border-[#D5D9D9] px-3 font-mono text-xs"
                  />
                  <button
                    type="submit"
                    className="h-9 rounded-lg bg-[#232F3E] px-3.5 text-xs font-bold text-white cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </form>

              {pincodeStatus && (
                <div className="mt-2.5 border-t border-[#F3F4F6] pt-2 text-xs">
                  {pincodeStatus.valid ? (
                    <div className="space-y-1">
                      <p className="flex items-center gap-1.5 font-semibold text-[#0F1111]">
                        <Truck className="h-3.5 w-3.5 text-[#007185]" />
                        <span>{pincodeStatus.eta}</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-[#565959]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#067D62]" />
                        <span>{pincodeStatus.message}</span>
                      </p>
                    </div>
                  ) : (
                    <p className="text-[#CC0C39]">{pincodeStatus.message}</p>
                  )}
                </div>
              )}
            </div>

            {/* Reviews */}
            {product.reviews.length > 0 && (
              <div className="rounded-2xl border border-[#EAECF0] bg-white p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase text-[#565959]">
                    Top Reviews from India
                  </h3>
                  <span className="flex items-center gap-1 text-xs font-medium text-[#067D62]">
                    <ShieldCheck className="h-3.5 w-3.5" /> Verified Purchase
                  </span>
                </div>
                <div className="mt-3 space-y-3 divide-y divide-[#F3F4F6]">
                  {product.reviews.map((rev) => (
                    <div key={rev.id} className="pt-2.5 first:pt-0 text-xs">
                      <p className="font-bold text-[#0F1111]">{rev.title}</p>
                      <p className="mt-1 text-[#374151]">{rev.comment}</p>
                      <p className="mt-1 text-[11px] text-[#565959]">
                        {rev.author} · {rev.location} · {rev.date}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
