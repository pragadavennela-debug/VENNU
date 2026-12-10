import React from 'react';
import {
  Home,
  User,
  Wallet,
  ShoppingCart,
  Menu,
} from 'lucide-react';
import { BottomTab } from '../types/store';

interface BottomTabNavProps {
  activeTab: BottomTab;
  onSelectTab: (tab: BottomTab) => void;
  cartCount: number;
}

const AlexaRingIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="9"
      stroke={active ? '#007185' : '#00A8E1'}
      strokeWidth="2.4"
    />
    <path
      d="M8.5 15.5C9.5 16.5 11.2 17 12.8 16.7C14.7 16.3 16 14.8 16 13"
      stroke={active ? '#007185' : '#0284C7'}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const BottomTabNav: React.FC<BottomTabNavProps> = ({
  activeTab,
  onSelectTab,
  cartCount,
}) => {
  const tabs: {
    id: BottomTab;
    label: string;
    icon?: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'you', label: 'You', icon: User },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'cart', label: 'Cart', icon: ShoppingCart },
    { id: 'menu', label: 'Menu', icon: Menu },
    { id: 'alexa', label: 'Alexa' },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E5E7EB] bg-white/95 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid h-14 max-w-lg grid-cols-6 items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                active ? 'text-[#007185]' : 'text-[#374151]'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-[2.5px] w-7 rounded-b-full bg-[#007185]"
                />
              )}
              <div className="relative flex items-center justify-center">
                {tab.id === 'alexa' ? (
                  <AlexaRingIcon active={active} />
                ) : (
                  Icon && (
                    <Icon
                      className={`h-5 w-5 ${
                        active ? 'stroke-[2.2]' : 'stroke-[1.7]'
                      }`}
                    />
                  )
                )}
                {tab.id === 'cart' && cartCount > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#007185] px-1 font-mono text-[10px] font-bold text-white tabular-nums">
                    {cartCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] tracking-tight whitespace-nowrap ${
                  active ? 'font-bold text-[#007185]' : 'font-medium'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
