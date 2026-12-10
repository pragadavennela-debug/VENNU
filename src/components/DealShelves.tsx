import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Product } from '../types/store';
import { formatINR } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface DealShelvesProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
}

export const DealShelves: React.FC<DealShelvesProps> = ({
  products,
  onOpenProduct,
}) => {
  const keepShoppingItems = products.filter((p) =>
    ['amz-fash-01', 'amz-fash-02', 'amz-daily-01', 'amz-ele-02'].includes(p.id)
  );

  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-1 sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-[#E5E7EB] bg-white p-3.5 shadow-2xs sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0F1111] sm:text-lg">
            Deals inspired by your browsing
          </h2>
          <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#007185]">
            See all deals <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
          {keepShoppingItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenProduct(item)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#F3F4F6] bg-[#FAFAFA] text-left transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="relative w-full">
                <ProductVisual
                  name={item.name}
                  imageUrl={item.imageUrl}
                  customVisual={item.customVisual}
                  className="aspect-[4/3] w-full"
                />
                {item.dealBadge && (
                  <span className="absolute left-2 top-2 rounded bg-[#CC0C39] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    {item.dealBadge}
                  </span>
                )}
              </div>
              <div className="p-2.5">
                <p className="truncate text-xs font-medium text-[#0F1111]">
                  {item.brand} · {item.subCategory}
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#0F1111]">
                  {formatINR(item.price)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
