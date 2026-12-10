import React, { useState } from 'react';
import {
  X,
  Check,
  Truck,
  Tv,
  CreditCard,
  QrCode,
  Mic,
  Search,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { formatINR } from '../data/catalog';

/* 1. JOIN PRIME MODAL */
interface PrimeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isPrimeMember: boolean;
  onTogglePrime: () => void;
}

export const PrimeModal: React.FC<PrimeModalProps> = ({
  isOpen,
  onClose,
  isPrimeMember,
  onTogglePrime,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Amazon Prime Membership"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#00A8E1]">
              amazon prime
            </span>
            <h2 className="text-lg font-bold text-[#0F1111]">
              {isPrimeMember ? 'Your Prime Benefits are Active' : 'Join Prime Today'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Prime modal"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F4F6] text-[#0F1111] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div className="flex items-start gap-3 rounded-xl bg-[#F0F9FF] p-3">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
            <div>
              <p className="font-bold text-[#0F1111]">Free 1-Day &amp; 9 mins Now Delivery</p>
              <p className="text-[#565959]">Zero minimum order value for pincode 531001.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-[#F0F9FF] p-3">
            <Tv className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
            <div>
              <p className="font-bold text-[#0F1111]">Prime Video &amp; Ad-free Music</p>
              <p className="text-[#565959]">Unlimited streaming across TV, mobile, and web.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-[#F0F9FF] p-3">
            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
            <div>
              <p className="font-bold text-[#0F1111]">5% Unlimited Cashback</p>
              <p className="text-[#565959]">On every purchase with Amazon Pay ICICI Bank credit card.</p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            onClick={() => {
              onTogglePrime();
              onClose();
            }}
            className={`h-11 flex-1 rounded-full text-xs font-bold cursor-pointer ${
              isPrimeMember
                ? 'border border-[#D5D9D9] bg-white text-[#0F1111]'
                : 'bg-[#FFD814] text-[#0F1111] hover:bg-[#F7CA00]'
            }`}
          >
            {isPrimeMember ? 'Cancel Prime Trial' : 'Start 30-Day Free Prime Trial'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* 2. QR SCAN & PAY UPI MODAL */
interface QrPayModalProps {
  isOpen: boolean;
  onClose: () => void;
  walletBalance: number;
  onPayMerchant: (merchant: string, amount: number) => boolean;
}

export const QrPayModal: React.FC<QrPayModalProps> = ({
  isOpen,
  onClose,
  walletBalance,
  onPayMerchant,
}) => {
  const [merchant, setMerchant] = useState('Sri Sai Kirana Store');
  const [amount, setAmount] = useState('150');
  const [paidMessage, setPaidMessage] = useState('');

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!numeric || numeric <= 0) return;
    const ok = onPayMerchant(merchant.trim() || 'UPI Merchant', numeric);
    if (ok) {
      setPaidMessage(`Paid ${formatINR(numeric)} to ${merchant} via Amazon Pay UPI`);
    } else {
      setPaidMessage('Insufficient Amazon Pay Wallet balance. Add money in Wallet.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Scan and Pay UPI"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-[#6D28D9]" />
            <h2 className="text-base font-bold text-[#0F1111]">
              Scan &amp; Pay · Amazon Pay UPI
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setPaidMessage('');
              onClose();
            }}
            aria-label="Close scanner"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F4F6] text-[#0F1111] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-col items-center rounded-2xl bg-[#111827] p-5 text-white">
          <div className="flex h-28 w-28 items-center justify-center rounded-2xl border-2 border-dashed border-[#00A8E1] bg-white/5">
            <QrCode className="h-14 w-14 text-[#FFD814]" />
          </div>
          <p className="mt-2.5 text-xs text-white/80">
            Wallet Balance: <span className="font-mono font-bold text-[#FFD814]">{formatINR(walletBalance)}</span>
          </p>
        </div>

        <form onSubmit={handlePay} className="mt-4 space-y-3">
          <input
            type="text"
            value={merchant}
            onChange={(e) => setMerchant(e.target.value)}
            placeholder="Merchant or UPI ID"
            className="h-10 w-full rounded-xl border border-[#D5D9D9] px-3 text-sm"
          />
          <input
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (₹)"
            className="h-10 w-full rounded-xl border border-[#D5D9D9] px-3 font-mono text-sm"
          />
          {paidMessage && (
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#067D62]">
              <Check className="h-4 w-4 shrink-0" />
              <span>{paidMessage}</span>
            </p>
          )}
          <button
            type="submit"
            className="h-11 w-full rounded-full bg-[#FFD814] text-xs font-bold text-[#0F1111] hover:bg-[#F7CA00] cursor-pointer"
          >
            Pay Now via Amazon Pay
          </button>
        </form>
      </div>
    </div>
  );
};

/* 3. ALEXA QUICK VOICE COMMANDS SHEET (Deterministic local action shortcuts) */
interface AlexaSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onRunSearch: (query: string) => void;
  onJumpToOrders: () => void;
  onJumpToNow: () => void;
}

export const AlexaSheet: React.FC<AlexaSheetProps> = ({
  isOpen,
  onClose,
  onRunSearch,
  onJumpToOrders,
  onJumpToNow,
}) => {
  const [command, setCommand] = useState('');

  if (!isOpen) return null;

  const quickCommands = [
    { label: "Search Levi's & Wrogn jeans", action: () => onRunSearch('Jeans') },
    { label: 'Show Allen Solly polos under ₹799', action: () => onRunSearch('Allen Solly') },
    { label: 'Open 9 mins Now delivery items', action: onJumpToNow },
    { label: 'Check my orders & delivery', action: onJumpToOrders },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;
    onRunSearch(command.trim());
    setCommand('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Alexa quick shopping commands"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl bg-[#0F172A] p-5 text-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#00A8E1] text-[#00A8E1]">
              <Mic className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold">Alexa Quick Shortcuts</h2>
              <p className="text-[11px] text-white/70">Tap a command or type to search store</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Alexa shortcuts"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-white/50" />
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Find Samsung A36, Fresh fruits, shoes..."
              className="h-10 w-full rounded-full bg-white/10 pl-9 pr-3 text-xs text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#00A8E1]"
            />
          </div>
          <button
            type="submit"
            className="h-10 rounded-full bg-[#00A8E1] px-4 text-xs font-bold text-white cursor-pointer"
          >
            Go
          </button>
        </form>

        <div className="mt-4 space-y-2">
          {quickCommands.map((q) => (
            <button
              key={q.label}
              type="button"
              onClick={() => {
                q.action();
                onClose();
              }}
              className="flex w-full items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-left text-xs font-medium text-white hover:bg-white/15 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#00A8E1]" />
                {q.label}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-white/60" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
