import React, { useState } from 'react';
import { Package } from 'lucide-react';
import { CustomVisualKey } from '../types/store';

interface ProductVisualProps {
  name: string;
  imageUrl?: string;
  customVisual?: CustomVisualKey;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  name,
  imageUrl,
  customVisual,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#F5F5F7] ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-200 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4F5F8] via-[#ECEEF3] to-[#E2E6EF] ${className}`}
      aria-label={name}
    >
      {customVisual === 'smartphone' && <SmartphonePlate />}
      {customVisual === 'jeans' && <JeansPlate />}
      {customVisual === 'perfume' && <PerfumePlate />}
      {customVisual === 'bedding' && <BeddingPlate />}
      {customVisual === 'smartwatch' && <SmartwatchStudioPlate />}
      {customVisual === 'keyboard' && <KeyboardStudioPlate />}
      {customVisual === 'trousers' && <TrousersStudioPlate />}
      {customVisual === 'chelsea-boots' && <BootsStudioPlate />}
      {!customVisual && (
        <div className="flex flex-col items-center gap-2 px-4 text-center text-[#5C5B57]">
          <Package className="h-8 w-8 stroke-[1.25]" />
          <span className="text-xs font-medium">{name}</span>
        </div>
      )}
    </div>
  );
};

const SmartphonePlate: React.FC = () => (
  <svg
    viewBox="0 0 320 240"
    className="h-full w-full"
    role="img"
    aria-label="Samsung Galaxy A36 5G"
  >
    <defs>
      <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0EA5E9" />
        <stop offset="55%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </linearGradient>
    </defs>
    <ellipse cx="160" cy="214" rx="70" ry="7" fill="#0F172A" opacity="0.14" />
    {/* Back phone showing triple camera */}
    <rect x="86" y="34" width="84" height="168" rx="14" fill="#1F5146" />
    <rect x="96" y="46" width="22" height="58" rx="10" fill="#13362E" />
    <circle cx="107" cy="57" r="6" fill="#0B131A" stroke="#74A899" strokeWidth="1.2" />
    <circle cx="107" cy="75" r="6" fill="#0B131A" stroke="#74A899" strokeWidth="1.2" />
    <circle cx="107" cy="93" r="5" fill="#0B131A" stroke="#74A899" strokeWidth="1.2" />
    {/* Front phone showing AMOLED */}
    <rect x="136" y="24" width="94" height="184" rx="15" fill="#111827" />
    <rect x="141" y="29" width="84" height="174" rx="11" fill="url(#screenGrad)" />
    <circle cx="183" cy="37" r="2.6" fill="#0F172A" />
    {/* Snapdragon chip visual */}
    <rect x="161" y="88" width="44" height="44" rx="6" fill="#0B1E40" stroke="#7DD3FC" strokeWidth="1.5" />
    <text x="183" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="sans-serif">5G</text>
    <text x="183" y="121" textAnchor="middle" fill="#93C5FD" fontSize="6" fontFamily="monospace">120Hz</text>
  </svg>
);

const JeansPlate: React.FC = () => (
  <svg
    viewBox="0 0 320 240"
    className="h-full w-full"
    role="img"
    aria-label="Men Slim Tapered Jet-Black Jeans"
  >
    <rect x="44" y="26" width="232" height="188" rx="12" fill="#161719" />
    {/* Waistband & belt loops */}
    <rect x="94" y="42" width="132" height="18" rx="2" fill="#222428" stroke="#36393F" strokeWidth="1" />
    <circle cx="160" cy="51" r="3.5" fill="#B89B5E" />
    {/* Denim legs */}
    <path d="M96 60 L224 60 L218 202 L172 202 L160 112 L148 202 L102 202 Z" fill="#1F2125" />
    {/* Pocket stitching */}
    <path d="M106 62 Q112 88 134 92" fill="none" stroke="#454952" strokeWidth="1.4" />
    <path d="M214 62 Q208 88 186 92" fill="none" stroke="#454952" strokeWidth="1.4" />
    <line x1="160" y1="60" x2="160" y2="108" stroke="#353840" strokeWidth="1.2" />
  </svg>
);

const PerfumePlate: React.FC = () => (
  <svg
    viewBox="0 0 320 240"
    className="h-full w-full"
    role="img"
    aria-label="Maison Noir Amber & Cedar Eau de Parfum"
  >
    <defs>
      <linearGradient id="amberGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B46525" />
        <stop offset="100%" stopColor="#5C2D0C" />
      </linearGradient>
      <linearGradient id="tealGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#14B8A6" />
        <stop offset="100%" stopColor="#0F5257" />
      </linearGradient>
    </defs>
    <ellipse cx="160" cy="212" rx="88" ry="7" fill="#0F172A" opacity="0.12" />
    {/* Bottle 1 Amber */}
    <rect x="94" y="64" width="32" height="20" rx="3" fill="#1C1917" />
    <rect x="80" y="84" width="60" height="120" rx="8" fill="url(#amberGlass)" />
    <rect x="90" y="114" width="40" height="46" rx="2" fill="#FAF9F6" opacity="0.92" />
    <text x="110" y="135" textAnchor="middle" fill="#141413" fontSize="7" fontWeight="bold">MAISON</text>
    <text x="110" y="147" textAnchor="middle" fill="#5C5B57" fontSize="6">AMBER</text>
    {/* Bottle 2 Teal */}
    <rect x="190" y="68" width="32" height="18" rx="3" fill="#1C1917" />
    <rect x="176" y="86" width="60" height="118" rx="8" fill="url(#tealGlass)" />
    <rect x="186" y="116" width="40" height="46" rx="2" fill="#FAF9F6" opacity="0.92" />
    <text x="206" y="137" textAnchor="middle" fill="#141413" fontSize="7" fontWeight="bold">MAISON</text>
    <text x="206" y="149" textAnchor="middle" fill="#5C5B57" fontSize="6">VETIVER</text>
  </svg>
);

const BeddingPlate: React.FC = () => (
  <svg
    viewBox="0 0 320 240"
    className="h-full w-full"
    role="img"
    aria-label="300 TC Pure Cotton Reversible Bedding Set"
  >
    <rect x="40" y="54" width="240" height="148" rx="10" fill="#E5E7EB" />
    {/* Headboard */}
    <rect x="50" y="42" width="220" height="58" rx="8" fill="#1E293B" />
    {/* Pillows */}
    <rect x="74" y="68" width="76" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
    <rect x="170" y="68" width="76" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
    {/* Duvet */}
    <rect x="52" y="96" width="216" height="96" rx="6" fill="#1D4ED8" />
    <rect x="52" y="96" width="216" height="22" fill="#F8FAFC" />
    {/* Quilted stitching */}
    <line x1="110" y1="124" x2="110" y2="184" stroke="#1E40AF" strokeWidth="1.5" />
    <line x1="160" y1="124" x2="160" y2="184" stroke="#1E40AF" strokeWidth="1.5" />
    <line x1="210" y1="124" x2="210" y2="184" stroke="#1E40AF" strokeWidth="1.5" />
  </svg>
);

const SmartwatchStudioPlate: React.FC = () => (
  <svg
    viewBox="0 0 320 240"
    className="h-full w-full"
    role="img"
    aria-label="Chronos S9 Titanium Smartwatch"
  >
    <defs>
      <linearGradient id="tiBody" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D6D3CB" />
        <stop offset="50%" stopColor="#A9A69E" />
        <stop offset="100%" stopColor="#7C7A73" />
      </linearGradient>
      <radialGradient id="dialGlow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#23252A" />
        <stop offset="100%" stopColor="#121316" />
      </radialGradient>
    </defs>
    <ellipse cx="160" cy="212" rx="68" ry="8" fill="#141413" opacity="0.12" />
    <rect x="136" y="24" width="48" height="44" rx="8" fill="#262624" />
    <rect x="136" y="168" width="48" height="40" rx="8" fill="#262624" />
    <rect x="114" y="62" width="92" height="112" rx="22" fill="url(#tiBody)" />
    <rect x="206" y="88" width="8" height="22" rx="3" fill="#8C8982" />
    <rect x="122" y="70" width="76" height="96" rx="16" fill="url(#dialGlow)" />
    <circle cx="160" cy="118" r="30" fill="none" stroke="#3F424A" strokeWidth="1" />
    <line x1="160" y1="118" x2="160" y2="96" stroke="#FAF9F6" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="160" y1="118" x2="177" y2="128" stroke="#FAF9F6" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="160" cy="118" r="2.8" fill="#A17C38" />
    <text x="160" y="138" textAnchor="middle" fill="#9CA3AF" fontSize="6.5" fontFamily="monospace">10:09 · 68 BPM</text>
  </svg>
);

const KeyboardStudioPlate: React.FC = () => (
  <svg
    viewBox="0 0 320 240"
    className="h-full w-full"
    role="img"
    aria-label="Keycraft Alloy 75% Mechanical Keyboard"
  >
    <rect x="38" y="70" width="248" height="114" rx="10" fill="#141413" opacity="0.1" />
    <rect x="34" y="62" width="252" height="114" rx="9" fill="#CFCBC2" stroke="#9E9A8F" strokeWidth="1.2" />
    <rect x="42" y="70" width="236" height="98" rx="5" fill="#1F2023" />
    {[0, 1, 2, 3, 4].map((row) =>
      Array.from({ length: 13 }).map((_, col) => {
        if (row === 4 && col >= 4 && col <= 7) return null;
        const isAccent = (row === 0 && col === 0) || (row === 4 && col === 12);
        const fill = isAccent ? '#1E3A8A' : col === 0 || col === 12 ? '#44464C' : '#E7E4DC';
        return (
          <rect
            key={`${row}-${col}`}
            x={47 + col * 17}
            y={76 + row * 17.5}
            width={14}
            height={14}
            rx={2.5}
            fill={fill}
          />
        );
      })
    )}
    <rect x="115" y="146" width="65" height="14" rx="2.5" fill="#E7E4DC" />
    <circle cx="264" cy="83" r="7.5" fill="#A17C38" />
  </svg>
);

const TrousersStudioPlate: React.FC = () => (
  <svg
    viewBox="0 0 320 240"
    className="h-full w-full"
    role="img"
    aria-label="Men Relaxed Single-Pleat Formal Trousers"
  >
    <ellipse cx="160" cy="214" rx="74" ry="7" fill="#141413" opacity="0.1" />
    <path
      d="M114 34 L206 34 L212 52 L198 206 L166 206 L160 98 L154 206 L122 206 L108 52 Z"
      fill="#EAE6DC"
      stroke="#D0C9BA"
      strokeWidth="1"
    />
    <rect x="114" y="32" width="92" height="14" rx="2" fill="#DFD9CC" />
    <line x1="136" y1="48" x2="138" y2="202" stroke="#C5BEB0" strokeWidth="1" />
    <line x1="184" y1="48" x2="182" y2="202" stroke="#C5BEB0" strokeWidth="1" />
  </svg>
);

const BootsStudioPlate: React.FC = () => (
  <svg
    viewBox="0 0 320 240"
    className="h-full w-full"
    role="img"
    aria-label="Siena Tobacco Suede Chelsea Boots"
  >
    <rect x="64" y="182" width="192" height="24" rx="2" fill="#DFDBD0" />
    <path
      d="M114 70 L158 70 L162 134 C174 146 208 154 236 160 C246 162 248 172 240 176 L108 176 L112 134 Z"
      fill="#7A5236"
    />
    <path d="M128 78 L148 78 L146 126 L126 126 Z" fill="#3B2B22" />
    <rect x="106" y="176" width="136" height="6" rx="1" fill="#1C1C1B" />
  </svg>
);
