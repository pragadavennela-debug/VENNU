import React, { useState } from 'react';
import {
  MapPin,
  ChevronDown,
  Search,
  Camera,
  Mic,
  QrCode,
  X,
  User,
  Smartphone,
  Shirt,
  Laptop,
  Lamp,
  ShoppingBasket,
  ShoppingCart,
  Check,
  Sparkles,
} from 'lucide-react';
import { Department, SavedAddress, ServiceMode } from '../types/store';

interface AmazonTopHeaderProps {
  serviceMode: ServiceMode;
  onSelectServiceMode: (mode: ServiceMode) => void;
  activeDepartment: Department;
  onSelectDepartment: (dept: Department) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedAddress: SavedAddress;
  onOpenAddressModal: () => void;
  isPrimeMember: boolean;
  onOpenPrimeModal: () => void;
  onOpenQrModal: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

const DEPARTMENT_TABS: {
  id: Department;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'For You', label: 'For you', icon: User },
  { id: 'Mobiles', label: 'Mobiles', icon: Smartphone },
  { id: 'Fashion', label: 'Fashion', icon: Shirt },
  { id: 'Electronics', label: 'Electronics', icon: Laptop },
  { id: 'Home', label: 'Home', icon: Lamp },
  { id: 'Daily Needs', label: 'Daily Needs', icon: ShoppingBasket },
];

export const AmazonTopHeader: React.FC<AmazonTopHeaderProps> = ({
  serviceMode,
  onSelectServiceMode,
  activeDepartment,
  onSelectDepartment,
  searchQuery,
  onSearchChange,
  selectedAddress,
  onOpenAddressModal,
  isPrimeMember,
  onOpenPrimeModal,
  onOpenQrModal,
  cartCount,
  onOpenCart,
  onOpenAccount,
}) => {
  const [voiceActive, setVoiceActive] = useState(false);

  const handleVoiceDemo = () => {
    setVoiceActive(true);
    const presets = ["Levi's Jeans", 'Allen Solly Polo', 'Galaxy A36', 'Fresh Basket'];
    const pick = presets[Math.floor(Math.random() * presets.length)];
    window.setTimeout(() => {
      onSearchChange(pick);
      setVoiceActive(false);
    }, 600);
  };

  const handleVisualLens = () => {
    onSelectServiceMode('All');
    onSelectDepartment('Fashion');
    onSearchChange('');
  };

  return (
    <header className="bg-gradient-to-b from-[#6D28D9] via-[#A855F7]/75 via-60% to-[#FFFFFF] text-[#0F1111]">
      {/* Row 1: Top Quick-Service Tiles (Pay, 9 mins Now, Fresh, Bazaar, Video) */}
      <div className="mx-auto max-w-[1320px] px-3 pt-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2.5 overflow-x-auto pb-2.5 no-scrollbar sm:justify-start sm:gap-3.5">
          {/* Pay Tile */}
          <button
            type="button"
            onClick={() => onSelectServiceMode('Pay')}
            className="flex shrink-0 flex-col items-center gap-1 cursor-pointer group"
          >
            <div
              className={`flex h-12 w-[62px] items-center justify-center rounded-2xl bg-white shadow-sm transition-transform active:scale-95 ${
                serviceMode === 'Pay'
                  ? 'ring-2 ring-[#FFD814]'
                  : 'ring-1 ring-white/50 group-hover:scale-[1.03]'
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#232F3E] text-[10px] font-extrabold tracking-tight text-[#FFD814]">
                pay
              </div>
            </div>
            <span className="text-[11px] font-semibold text-white drop-shadow-2xs whitespace-nowrap">
              Pay
            </span>
          </button>

          {/* 9 mins Now Tile */}
          <button
            type="button"
            onClick={() => onSelectServiceMode(serviceMode === 'Now' ? 'All' : 'Now')}
            className="flex shrink-0 flex-col items-center gap-1 cursor-pointer group"
          >
            <div
              className={`flex h-12 w-[62px] flex-col items-center justify-center rounded-2xl bg-white shadow-sm transition-transform active:scale-95 ${
                serviceMode === 'Now'
                  ? 'ring-2 ring-[#FFD814]'
                  : 'ring-1 ring-white/50 group-hover:scale-[1.03]'
              }`}
            >
              <span className="rounded-md bg-[#0284C7] px-1.5 py-0.5 text-[10px] font-extrabold leading-none text-white">
                +9
              </span>
              <span className="mt-0.5 text-[9px] font-bold leading-none text-[#0369A1]">
                mins
              </span>
            </div>
            <span className="text-[11px] font-semibold text-white drop-shadow-2xs whitespace-nowrap">
              Now
            </span>
          </button>

          {/* Fresh Tile */}
          <button
            type="button"
            onClick={() => onSelectServiceMode(serviceMode === 'Fresh' ? 'All' : 'Fresh')}
            className="flex shrink-0 flex-col items-center gap-1 cursor-pointer group"
          >
            <div
              className={`flex h-12 w-[62px] flex-col items-center justify-center rounded-2xl bg-white shadow-sm transition-transform active:scale-95 ${
                serviceMode === 'Fresh'
                  ? 'ring-2 ring-[#FFD814]'
                  : 'ring-1 ring-white/50 group-hover:scale-[1.03]'
              }`}
            >
              <ShoppingBasket className="h-5 w-5 text-[#15803D]" />
              <span className="text-[8px] font-bold uppercase tracking-tight text-[#15803D]">
                fresh
              </span>
            </div>
            <span className="text-[11px] font-semibold text-white drop-shadow-2xs whitespace-nowrap">
              Fresh
            </span>
          </button>

          {/* Crazy Prices Bazaar Tile */}
          <button
            type="button"
            onClick={() => onSelectServiceMode(serviceMode === 'Bazaar' ? 'All' : 'Bazaar')}
            className="flex shrink-0 flex-col items-center gap-1 cursor-pointer group"
          >
            <div
              className={`flex h-12 w-[62px] flex-col items-center justify-center rounded-2xl bg-[#FFFBEB] shadow-sm transition-transform active:scale-95 ${
                serviceMode === 'Bazaar'
                  ? 'ring-2 ring-[#FFD814]'
                  : 'ring-1 ring-white/50 group-hover:scale-[1.03]'
              }`}
            >
              <span className="text-[9px] font-extrabold uppercase leading-tight text-[#DC2626]">
                CRAZY
              </span>
              <span className="text-[8px] font-extrabold uppercase leading-tight text-[#0F1111]">
                PRICES
              </span>
            </div>
            <span className="text-[11px] font-semibold text-white drop-shadow-2xs whitespace-nowrap">
              Bazaar
            </span>
          </button>

          {/* Prime Video Tile */}
          <button
            type="button"
            onClick={() => onSelectServiceMode('Video')}
            className="flex shrink-0 flex-col items-center gap-1 cursor-pointer group"
          >
            <div
              className={`flex h-12 w-[62px] flex-col items-center justify-center rounded-2xl bg-[#0073E6] text-white shadow-sm transition-transform active:scale-95 ${
                serviceMode === 'Video'
                  ? 'ring-2 ring-[#FFD814]'
                  : 'ring-1 ring-white/50 group-hover:scale-[1.03]'
              }`}
            >
              <span className="text-[9px] font-bold leading-none">prime</span>
              <span className="text-[10px] font-extrabold leading-tight">
                video
              </span>
            </div>
            <span className="text-[11px] font-semibold text-white drop-shadow-2xs whitespace-nowrap">
              Video
            </span>
          </button>

          {serviceMode !== 'All' && (
            <button
              type="button"
              onClick={() => onSelectServiceMode('All')}
              className="ml-1 inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-black/25 px-3 text-[11px] font-semibold text-white hover:bg-black/35 cursor-pointer whitespace-nowrap"
            >
              <span>Clear {serviceMode}</span>
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Sticky Search Bar + QR Scanner + Desktop Actions */}
      <div className="sticky top-0 z-30 bg-[#7E22CE]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center gap-2.5 px-3 py-2 sm:px-6 lg:px-8">
          <div className="relative flex flex-1 items-center rounded-full bg-white text-[#0F1111] shadow-sm ring-1 ring-black/5">
            <Search className="pointer-events-none ml-3.5 h-4 w-4 shrink-0 text-[#374151]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                voiceActive
                  ? 'Listening...'
                  : 'Search or ask a question'
              }
              aria-label="Search Amazon products"
              className="h-10 w-full bg-transparent px-2.5 text-sm text-[#0F1111] placeholder:text-[#565959] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="flex h-8 w-8 items-center justify-center text-[#565959] hover:text-[#0F1111] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleVisualLens}
              aria-label="Visual search fashion"
              title="Visual Search"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#374151] hover:bg-[#F3F4F6] cursor-pointer"
            >
              <Camera className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleVoiceDemo}
              aria-label="Voice search"
              title="Voice Search"
              className={`mr-1 flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                voiceActive
                  ? 'bg-[#FFD814] text-[#0F1111]'
                  : 'text-[#374151] hover:bg-[#F3F4F6]'
              }`}
            >
              <Mic className="h-4 w-4" />
            </button>
          </div>

          {/* QR Scan Button */}
          <button
            type="button"
            onClick={onOpenQrModal}
            aria-label="Scan and Pay QR"
            title="Scan & Pay UPI"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <QrCode className="h-5 w-5" />
          </button>

          {/* Desktop Quick Account & Cart */}
          <div className="hidden items-center gap-2.5 lg:flex shrink-0">
            <button
              type="button"
              onClick={onOpenAccount}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/15 px-4 text-xs font-semibold text-white hover:bg-white/25 cursor-pointer whitespace-nowrap"
            >
              <User className="h-4 w-4" />
              <span>You</span>
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#FFD814] px-4 text-xs font-bold text-[#0F1111] hover:bg-[#F7CA00] cursor-pointer whitespace-nowrap"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Cart</span>
              <span className="rounded-full bg-[#0F1111] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Deliver to 531001 & Join Prime Pill */}
      <div className="mx-auto max-w-[1320px] px-3 pt-2 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenAddressModal}
            className="flex min-w-0 items-center gap-1.5 py-1 text-left text-xs font-medium text-[#1F2937] hover:text-[#0F1111] cursor-pointer"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#1F2937]" />
            <span className="truncate font-semibold text-[#111827]">
              Deliver to {selectedAddress.pincode}
            </span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#374151]" />
          </button>

          <button
            type="button"
            onClick={onOpenPrimeModal}
            className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-3.5 text-xs font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap ${
              isPrimeMember
                ? 'bg-[#0F172A] text-[#00A8E1] ring-1 ring-[#00A8E1]/40'
                : 'bg-[#00A8E1] text-white hover:bg-[#0095C8]'
            }`}
          >
            {isPrimeMember ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Prime Active</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3 w-3" />
                <span>Join Prime</span>
              </>
            )}
          </button>
        </div>

        {/* Row 4: Horizontal Category Strip (For you, Mobiles, Fashion, Electronics, Home, Daily Needs) */}
        <nav
          aria-label="Product categories"
          className="mt-1.5 flex items-center justify-between gap-2 overflow-x-auto border-b border-[#E5E7EB]/80 pt-1 no-scrollbar sm:justify-start sm:gap-7"
        >
          {DEPARTMENT_TABS.map((dept) => {
            const Icon = dept.icon;
            const isActive = activeDepartment === dept.id;
            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => onSelectDepartment(dept.id)}
                className={`relative flex min-w-[58px] shrink-0 flex-col items-center gap-1 pb-2 pt-1 text-[11px] transition-colors cursor-pointer ${
                  isActive
                    ? 'font-bold text-[#0F1111]'
                    : 'font-medium text-[#374151] hover:text-[#0F1111]'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    isActive ? 'stroke-[2.1] text-[#0F1111]' : 'stroke-[1.6]'
                  }`}
                />
                <span className="whitespace-nowrap">{dept.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1 right-1 h-[2.5px] rounded-full bg-[#0F1111]"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
