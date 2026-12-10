import React, { useEffect } from 'react';
import { X, Star } from 'lucide-react';
import { Product } from '../types/store';
import { formatINR, getDiscountPercent } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface CompareModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemoveProduct: (id: string) => void;
  onAddToBag: (product: Product) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  products,
  onClose,
  onRemoveProduct,
  onAddToBag,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || products.length < 2) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Compare products"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-[#F8FAFC] p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3.5">
          <div>
            <h2 className="text-lg font-bold text-[#0F1111]">
              Compare Products
            </h2>
            <p className="text-xs text-[#565959]">
              Side-by-side price, customer ratings &amp; specs
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0F1111] shadow-2xs cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB]">
                <th className="w-36 py-3 pr-4 font-semibold text-[#565959]">
                  Feature
                </th>
                {products.map((p) => (
                  <th key={p.id} className="p-2.5 align-top">
                    <div className="space-y-2.5 rounded-xl border border-[#EAECF0] bg-white p-3">
                      <ProductVisual
                        name={p.name}
                        imageUrl={p.imageUrl}
                        customVisual={p.customVisual}
                        className="aspect-[4/3] w-full rounded-lg"
                      />
                      <p className="text-xs font-bold text-[#0F1111]">
                        {p.name}
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onAddToBag(p)}
                          className="rounded-full bg-[#FFD814] px-3 py-1.5 text-[11px] font-bold text-[#0F1111] cursor-pointer"
                        >
                          Add to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveProduct(p.id)}
                          className="text-[11px] font-medium text-[#565959] hover:text-[#0F1111] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] bg-white">
              <tr>
                <td className="p-3 font-semibold text-[#565959]">Price</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 font-mono tabular-nums">
                    <span className="text-sm font-bold text-[#0F1111]">
                      {formatINR(p.price)}
                    </span>{' '}
                    <span className="text-[#565959] line-through">
                      {formatINR(p.mrp)}
                    </span>{' '}
                    <span className="font-bold text-[#CC0C39]">
                      (-{getDiscountPercent(p.price, p.mrp)}%)
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#565959]">Rating</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 font-mono tabular-nums">
                    <span className="inline-flex items-center gap-1 font-bold text-[#0F1111]">
                      {p.rating.toFixed(1)}{' '}
                      <Star className="h-3 w-3 fill-[#FFA41C] text-[#FFA41C]" />
                    </span>{' '}
                    <span className="text-[#565959]">
                      ({p.reviewCount.toLocaleString('en-IN')})
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#565959]">Department</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 text-[#0F1111]">
                    {p.department} · {p.subCategory}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#565959]">Delivery</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 text-[#0F1111]">
                    {p.now9Mins ? '9 mins Now' : 'Prime 1-2d'} ·{' '}
                    {p.codAvailable ? 'COD Available' : 'Prepaid'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#565959]">
                  Key Spec
                </td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 text-[#374151]">
                    {p.specs[0]?.label}: {p.specs[0]?.value}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
