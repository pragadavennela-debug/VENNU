import React, { useMemo, useState } from 'react';
import {
  Heart,
  Star,
  SlidersHorizontal,
  ArrowLeftRight,
  Check,
  ShoppingCart,
  Zap,
} from 'lucide-react';
import {
  Department,
  Product,
  ServiceMode,
  SortOption,
} from '../types/store';
import { formatINR, getDiscountPercent } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface CatalogSectionProps {
  products: Product[];
  serviceMode: ServiceMode;
  activeDepartment: Department;
  searchQuery: string;
  onResetFilters: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onOpenCompare: () => void;
  onClearCompare: () => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  recentlyAddedId: string | null;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  serviceMode,
  activeDepartment,
  searchQuery,
  onResetFilters,
  wishlistIds,
  onToggleWishlist,
  compareIds,
  onToggleCompare,
  onOpenCompare,
  onClearCompare,
  onOpenProduct,
  onQuickAdd,
  recentlyAddedId,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(75000);
  const [nowOnly, setNowOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      if (serviceMode === 'Now' && !item.now9Mins) return false;
      if (serviceMode === 'Fresh' && !item.freshPick && item.department !== 'Daily Needs') return false;
      if (serviceMode === 'Bazaar' && !item.bazaarDeal && item.price > 999) return false;

      if (activeDepartment !== 'For You' && item.department !== activeDepartment) {
        return false;
      }
      if (savedOnly && !wishlistIds.includes(item.id)) return false;
      if (nowOnly && !item.now9Mins) return false;
      if (item.price > maxPrice) return false;

      if (q) {
        const haystack = [
          item.name,
          item.brand,
          item.department,
          item.subCategory,
          item.summary,
          ...item.specs.map((s) => `${s.label} ${s.value}`),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    }
    return sorted;
  }, [
    products,
    serviceMode,
    activeDepartment,
    savedOnly,
    wishlistIds,
    nowOnly,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const compareProducts = useMemo(
    () => products.filter((p) => compareIds.includes(p.id)),
    [products, compareIds]
  );

  const headingLabel =
    serviceMode === 'Now'
      ? '9 mins Now · Express Delivery'
      : serviceMode === 'Fresh'
      ? 'Amazon Fresh · Daily Produce & Essentials'
      : serviceMode === 'Bazaar'
      ? 'Amazon Bazaar · Crazy Prices'
      : activeDepartment === 'For You'
      ? 'Recommended for you'
      : `${activeDepartment} Store`;

  return (
    <section
      id="catalog-workspace"
      className="mx-auto max-w-[1320px] px-3 py-4 sm:px-6 lg:px-8"
    >
      {/* Toolbar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-3.5 shadow-2xs sm:px-5">
        <div>
          <h2 className="text-base font-bold text-[#0F1111] sm:text-lg">
            {headingLabel}
          </h2>
          <p className="text-xs text-[#565959] tabular-nums">
            Showing {filteredProducts.length} results
            {searchQuery ? ` for "${searchQuery}"` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold cursor-pointer whitespace-nowrap ${
              savedOnly
                ? 'border-[#007185] bg-[#F0F9FF] text-[#007185]'
                : 'border-[#D5D9D9] bg-white text-[#0F1111]'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                savedOnly ? 'fill-[#CC0C39] text-[#CC0C39]' : ''
              }`}
            />
            <span>Saved ({wishlistIds.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold cursor-pointer whitespace-nowrap ${
              showFilters
                ? 'border-[#232F3E] bg-[#232F3E] text-white'
                : 'border-[#D5D9D9] bg-white text-[#0F1111]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filter</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="h-10 rounded-xl border border-[#D5D9D9] bg-white px-3 text-xs font-semibold text-[#0F1111] cursor-pointer focus:border-[#007185] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Avg. Customer Review</option>
          </select>
        </div>
      </div>

      {/* Expandable Filter Strip */}
      {showFilters && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#0F1111]">Price:</span>
              {[
                { label: 'All', val: 75000 },
                { label: 'Under ₹1,000', val: 1000 },
                { label: 'Under ₹3,000', val: 3000 },
                { label: 'Under ₹30,000', val: 30000 },
              ].map((b) => (
                <button
                  key={b.val}
                  type="button"
                  onClick={() => setMaxPrice(b.val)}
                  className={`h-8 rounded-lg px-2.5 font-medium cursor-pointer whitespace-nowrap ${
                    maxPrice === b.val
                      ? 'bg-[#232F3E] text-white'
                      : 'bg-[#F3F4F6] text-[#374151]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <label className="flex cursor-pointer items-center gap-2 font-medium text-[#0F1111]">
              <input
                type="checkbox"
                checked={nowOnly}
                onChange={(e) => setNowOnly(e.target.checked)}
                className="h-4 w-4 accent-[#007185]"
              />
              <span>9 mins Now Eligible</span>
            </label>
          </div>

          <button
            type="button"
            onClick={() => {
              setMaxPrice(75000);
              setNowOnly(false);
              setSavedOnly(false);
              onResetFilters();
            }}
            className="text-xs font-semibold text-[#007185] hover:underline cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-[#E5E7EB] bg-white px-6 py-14 text-center">
          <p className="text-base font-bold text-[#0F1111]">
            No matching items found
          </p>
          <p className="mt-1 text-xs text-[#565959]">
            Try clearing your filters or searching for jeans, polos, phones, or groceries.
          </p>
          <button
            type="button"
            onClick={() => {
              setMaxPrice(75000);
              setNowOnly(false);
              setSavedOnly(false);
              onResetFilters();
            }}
            className="mt-4 h-10 rounded-full bg-[#FFD814] px-6 text-xs font-bold text-[#0F1111] hover:bg-[#F7CA00] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const isSaved = wishlistIds.includes(product.id);
            const isCompared = compareIds.includes(product.id);
            const isJustAdded = recentlyAddedId === product.id;
            const discount = getDiscountPercent(product.price, product.mrp);

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xs transition-all duration-150 hover:shadow-md"
              >
                <div>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="block w-full text-left cursor-pointer"
                      aria-label={`View ${product.name}`}
                    >
                      <ProductVisual
                        name={product.name}
                        imageUrl={product.imageUrl}
                        customVisual={product.customVisual}
                        className="aspect-[4/3] w-full"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isSaved
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name}`
                      }
                      className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-xs backdrop-blur-xs cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isSaved
                            ? 'fill-[#CC0C39] text-[#CC0C39]'
                            : 'text-[#6B7280]'
                        }`}
                      />
                    </button>

                    {product.now9Mins && (
                      <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-bold text-[#0284C7] shadow-2xs">
                        <Zap className="h-3 w-3 fill-[#0284C7]" />
                        9 mins
                      </span>
                    )}
                  </div>

                  <div className="p-3 pb-2">
                    <p className="truncate text-[11px] font-semibold text-[#565959]">
                      {product.brand} · {product.subCategory}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="mt-1 block text-left cursor-pointer"
                    >
                      <h3 className="line-clamp-2 text-xs font-semibold leading-snug text-[#0F1111] group-hover:text-[#007185] sm:text-sm">
                        {product.name}
                      </h3>
                    </button>

                    {/* Rating & Prime Line */}
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#0F1111] tabular-nums">
                        {product.rating.toFixed(1)}
                        <Star className="h-3 w-3 fill-[#FFA41C] text-[#FFA41C]" />
                      </span>
                      <span className="text-[11px] text-[#007185] tabular-nums">
                        ({product.reviewCount.toLocaleString('en-IN')})
                      </span>
                      {product.primeEligible && (
                        <span className="ml-auto text-[10px] font-extrabold text-[#00A8E1]">
                          prime
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Price + Actions */}
                <div className="px-3 pb-3 pt-1">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="font-mono text-sm font-bold tabular-nums text-[#0F1111] sm:text-base">
                      {formatINR(product.price)}
                    </span>
                    {discount > 0 && (
                      <>
                        <span className="font-mono text-[11px] tabular-nums text-[#565959] line-through">
                          {formatINR(product.mrp)}
                        </span>
                        <span className="text-[11px] font-bold text-[#CC0C39] tabular-nums">
                          -{discount}%
                        </span>
                      </>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className={`inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        isJustAdded
                          ? 'bg-[#067D62] text-white'
                          : 'bg-[#FFD814] text-[#0F1111] hover:bg-[#F7CA00]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleCompare(product.id)}
                      aria-label={`Compare ${product.name}`}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                        isCompared
                          ? 'border-[#007185] bg-[#F0F9FF] text-[#007185]'
                          : 'border-[#D5D9D9] bg-white text-[#565959] hover:text-[#0F1111]'
                      }`}
                    >
                      <ArrowLeftRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Floating Compare Bar */}
      {compareProducts.length > 0 && (
        <div className="fixed bottom-16 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 rounded-2xl bg-[#232F3E] px-4 py-3 text-white shadow-xl lg:bottom-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#FFD814]">
                Compare ({compareProducts.length}/3)
              </p>
              <p className="truncate text-[11px] text-white/80">
                {compareProducts.map((p) => p.name).join(' · ')}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onClearCompare}
                className="px-2 py-1 text-xs text-white/75 hover:text-white cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                disabled={compareProducts.length < 2}
                onClick={onOpenCompare}
                className="h-9 rounded-full bg-[#FFD814] px-4 text-xs font-bold text-[#0F1111] disabled:opacity-50 cursor-pointer"
              >
                Compare
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
