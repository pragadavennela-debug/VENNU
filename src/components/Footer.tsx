import React from 'react';
import { Department } from '../types/store';

interface FooterProps {
  onSelectDepartment: (dept: Department) => void;
  onOpenAccount: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectDepartment,
  onOpenAccount,
}) => {
  const jumpTo = (dept: Department) => {
    onSelectDepartment(dept);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#232F3E] pb-18 text-white lg:pb-8">
      <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 px-4 py-6 text-xs text-white/80 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <span className="font-bold text-white">amazon.in Storefront</span>
          <p className="mt-1 text-white/70">
            © {new Date().getFullYear()} All prices inclusive of GST · 5% Unlimited Cashback with Amazon Pay ICICI Card.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-medium text-white/90">
          <button
            type="button"
            onClick={() => jumpTo('Mobiles')}
            className="hover:text-[#FFD814] cursor-pointer"
          >
            Mobiles
          </button>
          <button
            type="button"
            onClick={() => jumpTo('Fashion')}
            className="hover:text-[#FFD814] cursor-pointer"
          >
            Fashion
          </button>
          <button
            type="button"
            onClick={() => jumpTo('Electronics')}
            className="hover:text-[#FFD814] cursor-pointer"
          >
            Electronics
          </button>
          <button
            type="button"
            onClick={() => jumpTo('Daily Needs')}
            className="hover:text-[#FFD814] cursor-pointer"
          >
            Daily Needs
          </button>
          <button
            type="button"
            onClick={onOpenAccount}
            className="hover:text-[#FFD814] cursor-pointer"
          >
            Your Orders
          </button>
        </div>
      </div>
    </footer>
  );
};
