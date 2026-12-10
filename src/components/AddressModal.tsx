import React, { useState } from 'react';
import { X, MapPin, Plus, Check } from 'lucide-react';
import { SavedAddress } from '../types/store';

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  addresses: SavedAddress[];
  selectedAddressId: string;
  onSelectAddress: (id: string) => void;
  onAddAddress: (addr: SavedAddress) => void;
}

export const AddressModal: React.FC<AddressModalProps> = ({
  isOpen,
  onClose,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
}) => {
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState<'HOME' | 'WORK' | 'OTHER'>('HOME');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [line1, setLine1] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !line1.trim() || !/^\d{6}$/.test(pincode.trim())) {
      return;
    }
    const newAddr: SavedAddress = {
      id: `addr-${Date.now()}`,
      label,
      fullName: fullName.trim(),
      phone: phone.trim() || '9876543210',
      line1: line1.trim(),
      city: city.trim() || 'Anakapalle, AP',
      pincode: pincode.trim(),
    };
    onAddAddress(newAddr);
    setAdding(false);
    setFullName('');
    setPhone('');
    setLine1('');
    setCity('');
    setPincode('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Choose your location"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#D1D5DB] sm:hidden" />

        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
          <h2 className="text-base font-bold text-[#0F1111]">
            Choose your location
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location modal"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F4F6] text-[#0F1111] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!adding ? (
          <div className="mt-4 space-y-3">
            {addresses.map((addr) => {
              const selected = addr.id === selectedAddressId;
              return (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => {
                    onSelectAddress(addr.id);
                    onClose();
                  }}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#007185] bg-[#F0F9FF]'
                      : 'border-[#E5E7EB] bg-white hover:border-[#9CA3AF]'
                  }`}
                >
                  <MapPin
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      selected ? 'text-[#007185]' : 'text-[#565959]'
                    }`}
                  />
                  <div className="flex-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#0F1111]">
                        {addr.fullName}
                      </span>
                      <span className="rounded bg-[#E5E7EB] px-1.5 py-0.5 text-[10px] font-bold text-[#374151]">
                        {addr.label}
                      </span>
                    </div>
                    <p className="mt-1 text-[#565959]">
                      {addr.line1}, {addr.city} –{' '}
                      <span className="font-mono font-semibold text-[#0F1111]">
                        {addr.pincode}
                      </span>
                    </p>
                  </div>
                  {selected && (
                    <Check className="h-4 w-4 shrink-0 text-[#007185]" />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setAdding(true)}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-dashed border-[#007185] text-xs font-bold text-[#007185] hover:bg-[#F0F9FF] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Enter an Indian pincode / Add address</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSave} className="mt-4 space-y-3">
            <div className="flex gap-2">
              {(['HOME', 'WORK', 'OTHER'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setLabel(t)}
                  className={`h-8 rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                    label === t
                      ? 'bg-[#232F3E] text-white'
                      : 'bg-[#F3F4F6] text-[#374151]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name"
              className="h-10 w-full rounded-lg border border-[#D5D9D9] px-3 text-sm"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit Mobile"
                className="h-10 rounded-lg border border-[#D5D9D9] px-3 text-sm font-mono"
              />
              <input
                type="text"
                required
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="6-digit Pincode"
                className="h-10 rounded-lg border border-[#D5D9D9] px-3 text-sm font-mono"
              />
            </div>
            <input
              type="text"
              required
              value={line1}
              onChange={(e) => setLine1(e.target.value)}
              placeholder="Flat, House no., Street"
              className="h-10 w-full rounded-lg border border-[#D5D9D9] px-3 text-sm"
            />
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Town/City"
              className="h-10 w-full rounded-lg border border-[#D5D9D9] px-3 text-sm"
            />
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="h-10 flex-1 rounded-full border border-[#D5D9D9] text-xs font-semibold text-[#374151] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-10 flex-1 rounded-full bg-[#FFD814] text-xs font-bold text-[#0F1111] cursor-pointer"
              >
                Save Address
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
