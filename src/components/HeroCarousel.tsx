import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, CreditCard } from 'lucide-react';
import { HERO_PROMO_CARDS } from '../data/catalog';

interface HeroCarouselProps {
  onSelectProductById: (productId: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onSelectProductById,
}) => {
  const [activeIndex, setActiveIndex] = useState(1); // Start centered on the purple Levi's | WROGN card like screenshot
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    // Center the second card on mobile viewports on initial mount
    const child = container.children[1] as HTMLElement | undefined;
    if (child && window.innerWidth < 1024) {
      const offset =
        child.offsetLeft - (container.clientWidth - child.clientWidth) / 2;
      container.scrollTo({ left: Math.max(0, offset), behavior: 'auto' });
    }
  }, []);

  const scrollToCard = (idx: number) => {
    setActiveIndex(idx);
    const container = scrollRef.current;
    const child = container?.children[idx] as HTMLElement | undefined;
    if (container && child) {
      const offset =
        child.offsetLeft - (container.clientWidth - child.clientWidth) / 2;
      container.scrollTo({ left: Math.max(0, offset), behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label="Ultimate brand sale showcase"
      className="bg-gradient-to-b from-[#FFFFFF] via-[#F9F6FE] to-[#F4F5F7] pt-3 pb-4"
    >
      <div className="mx-auto max-w-[1320px] sm:px-6 lg:px-8">
        <div className="relative">
          {/* Mobile: edge-peeking horizontal snap carousel matching screenshot; Desktop: 3-column grid */}
          <div
            ref={scrollRef}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0"
          >
            {HERO_PROMO_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectProductById(card.productId)}
                className={`group relative flex w-[76vw] max-w-[330px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b ${card.bgClass} p-3.5 text-left text-white shadow-md transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer lg:w-full lg:max-w-none`}
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-tight text-white/95">
                    {card.kicker}
                  </p>
                  <h2 className="mt-0.5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-[26px]">
                    {card.headline}
                  </h2>

                  {/* Brand Lockup */}
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="inline-flex items-center rounded bg-white px-2 py-0.5 text-[11px] font-black tracking-wide text-[#0F1111]">
                      {card.brandTop}
                    </span>
                    {card.brandSub && (
                      <>
                        <span className="text-white/50">|</span>
                        <span className="text-xs font-extrabold tracking-wider text-white">
                          {card.brandSub}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Framed Product Image */}
                  <div className="mt-3 overflow-hidden rounded-xl border-2 border-white/90 bg-white shadow-xs">
                    <img
                      src={card.imageUrl}
                      alt={`${card.brandTop} ${card.headline}`}
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Amazon Pay ICICI Bank Cashback Strip */}
                <div className="mt-3">
                  <div className="flex items-center gap-2 rounded-lg bg-white/95 px-2.5 py-1.5 text-[#0F1111]">
                    <div className="flex h-6 w-9 shrink-0 items-center justify-center rounded bg-[#232F3E] text-[8px] font-bold leading-none text-[#FFD814]">
                      <CreditCard className="h-3.5 w-3.5 text-[#FFD814]" />
                    </div>
                    <p className="text-[10px] font-semibold leading-tight text-[#111827]">
                      {card.cashbackLine}
                    </p>
                  </div>
                  <p className="mt-1 text-[9px] text-white/80">*T&amp;C apply</p>
                </div>

                {idx === activeIndex && (
                  <span className="sr-only">Active featured card</span>
                )}
              </button>
            ))}
          </div>

          {/* Mobile Pagination Controls */}
          <div className="mt-2 flex items-center justify-center gap-2 lg:hidden">
            <button
              type="button"
              aria-label="Previous promo"
              onClick={() =>
                scrollToCard(
                  (activeIndex - 1 + HERO_PROMO_CARDS.length) %
                    HERO_PROMO_CARDS.length
                )
              }
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0F1111] shadow-2xs cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {HERO_PROMO_CARDS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`View ${c.brandTop} offer`}
                  onClick={() => scrollToCard(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-5 bg-[#6D28D9]'
                      : 'w-1.5 bg-[#D1D5DB]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next promo"
              onClick={() =>
                scrollToCard((activeIndex + 1) % HERO_PROMO_CARDS.length)
              }
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0F1111] shadow-2xs cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
