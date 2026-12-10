import React, { useEffect, useMemo, useState } from 'react';
import {
  CATALOG_PRODUCTS,
  DEFAULT_ADDRESSES,
  INITIAL_CART_ITEMS,
  INITIAL_WALLET_TRANSACTIONS,
} from './data/catalog';
import {
  BottomTab,
  CartItem,
  Department,
  Order,
  Product,
  SavedAddress,
  ServiceMode,
  WalletTransaction,
} from './types/store';
import { AmazonTopHeader } from './components/AmazonTopHeader';
import { HeroCarousel } from './components/HeroCarousel';
import { DealShelves } from './components/DealShelves';
import { CatalogSection } from './components/CatalogSection';
import { BottomTabNav } from './components/BottomTabNav';
import {
  MenuView,
  VideoView,
  WalletView,
  YouView,
} from './components/TabViews';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CompareModal } from './components/CompareModal';
import { CartDrawer } from './components/CartDrawer';
import { AddressModal } from './components/AddressModal';
import { AlexaSheet, PrimeModal, QrPayModal } from './components/AmazonModals';

const CART_KEY = 'amzn_in_cart_v1';
const WISHLIST_KEY = 'amzn_in_wishlist_v1';
const ORDERS_KEY = 'amzn_in_orders_v1';
const ADDRESSES_KEY = 'amzn_in_addresses_v1';
const PRIME_KEY = 'amzn_in_prime_v1';
const WALLET_BAL_KEY = 'amzn_in_wallet_bal_v1';
const WALLET_TX_KEY = 'amzn_in_wallet_tx_v1';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [serviceMode, setServiceMode] = useState<ServiceMode>('All');
  const [activeDepartment, setActiveDepartment] =
    useState<Department>('For You');
  const [activeTab, setActiveTab] = useState<BottomTab>('home');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStored<CartItem[]>(CART_KEY, INITIAL_CART_ITEMS)
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStored<string[]>(WISHLIST_KEY, ['amz-fash-01'])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStored<Order[]>(ORDERS_KEY, [])
  );
  const [addresses, setAddresses] = useState<SavedAddress[]>(() =>
    readStored<SavedAddress[]>(ADDRESSES_KEY, DEFAULT_ADDRESSES)
  );
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    () => DEFAULT_ADDRESSES[0].id
  );
  const [isPrimeMember, setIsPrimeMember] = useState<boolean>(() =>
    readStored<boolean>(PRIME_KEY, false)
  );
  const [walletBalance, setWalletBalance] = useState<number>(() =>
    readStored<number>(WALLET_BAL_KEY, 1601)
  );
  const [walletTransactions, setWalletTransactions] = useState<
    WalletTransaction[]
  >(() =>
    readStored<WalletTransaction[]>(WALLET_TX_KEY, INITIAL_WALLET_TRANSACTIONS)
  );

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAddressOpen, setIsAddressOpen] = useState(false);
  const [isPrimeOpen, setIsPrimeOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isAlexaOpen, setIsAlexaOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
    } catch {
      // ignore
    }
  }, [addresses]);

  useEffect(() => {
    try {
      localStorage.setItem(PRIME_KEY, JSON.stringify(isPrimeMember));
    } catch {
      // ignore
    }
  }, [isPrimeMember]);

  useEffect(() => {
    try {
      localStorage.setItem(WALLET_BAL_KEY, JSON.stringify(walletBalance));
    } catch {
      // ignore
    }
  }, [walletBalance]);

  useEffect(() => {
    try {
      localStorage.setItem(WALLET_TX_KEY, JSON.stringify(walletTransactions));
    } catch {
      // ignore
    }
  }, [walletTransactions]);

  const selectedAddress = useMemo(
    () =>
      addresses.find((a) => a.id === selectedAddressId) ??
      addresses[0] ??
      DEFAULT_ADDRESSES[0],
    [addresses, selectedAddressId]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistProducts = useMemo(
    () => CATALOG_PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const compareProducts = useMemo(
    () => CATALOG_PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const addItemToCart = (
    product: Product,
    finish?: string,
    size?: string,
    openDrawer = false
  ) => {
    const chosenFinish = finish ?? product.finishes[0]?.name ?? 'Standard';
    const chosenSize = size ?? product.sizes[0] ?? 'Standard';
    const key = `${product.id}__${chosenFinish}__${chosenSize}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          brand: product.brand,
          department: product.department,
          price: product.price,
          mrp: product.mrp,
          finish: chosenFinish,
          size: chosenSize,
          quantity: 1,
          imageUrl: product.imageUrl,
          customVisual: product.customVisual,
        },
      ];
    });

    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);

    if (openDrawer) {
      setSelectedProduct(null);
      setIsCartOpen(true);
    }
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleAddMoney = (amount: number) => {
    setWalletBalance((prev) => prev + amount);
    setWalletTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: 'Amazon Pay Wallet Top-up',
        subtitle: 'UPI Instant Add · Credited',
        amount,
        type: 'credit',
        date: 'Today',
      },
      ...prev,
    ]);
  };

  const handleWalletDebit = (title: string, amount: number): boolean => {
    if (walletBalance < amount) return false;
    setWalletBalance((prev) => prev - amount);
    setWalletTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title,
        subtitle: 'Amazon Pay UPI · Paid',
        amount,
        type: 'debit',
        date: 'Today',
      },
      ...prev,
    ]);
    return true;
  };

  const handlePlaceOrder = (order: Order) => {
    if (order.paymentMethod === 'AmazonPay' && walletBalance >= order.total) {
      handleWalletDebit(`Amazon Order #${order.id}`, order.total);
    }
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleSelectBottomTab = (tab: BottomTab) => {
    if (tab === 'cart') {
      setIsCartOpen(true);
      return;
    }
    if (tab === 'alexa') {
      setIsAlexaOpen(true);
      return;
    }
    if (tab === 'home') {
      setServiceMode('All');
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDepartment = (dept: Department) => {
    setActiveDepartment(dept);
    if (serviceMode === 'Pay' || serviceMode === 'Video') {
      setServiceMode('All');
    }
    setActiveTab('home');
  };

  const handleSelectServiceMode = (mode: ServiceMode) => {
    if (mode === 'Pay') {
      setServiceMode('All');
      setActiveTab('wallet');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setServiceMode(mode);
    setActiveTab('home');
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (q.trim() && activeTab !== 'home') {
      setActiveTab('home');
    }
  };

  const showHeroAndDeals =
    activeTab === 'home' &&
    serviceMode === 'All' &&
    activeDepartment === 'For You' &&
    searchQuery.trim() === '';

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#0F1111]">
      <AmazonTopHeader
        serviceMode={serviceMode}
        onSelectServiceMode={handleSelectServiceMode}
        activeDepartment={activeDepartment}
        onSelectDepartment={handleSelectDepartment}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedAddress={selectedAddress}
        onOpenAddressModal={() => setIsAddressOpen(true)}
        isPrimeMember={isPrimeMember}
        onOpenPrimeModal={() => setIsPrimeOpen(true)}
        onOpenQrModal={() => setIsQrOpen(true)}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAccount={() => {
          setActiveTab('you');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="pb-6">
        {activeTab === 'home' && serviceMode === 'Video' && (
          <VideoView
            products={CATALOG_PRODUCTS}
            onOpenProduct={setSelectedProduct}
            onQuickAdd={(p) => addItemToCart(p, undefined, undefined, true)}
            onBackHome={() => setServiceMode('All')}
          />
        )}

        {activeTab === 'home' && serviceMode !== 'Video' && (
          <>
            {showHeroAndDeals && (
              <>
                <HeroCarousel
                  onSelectProductById={(pid) => {
                    const found = CATALOG_PRODUCTS.find((p) => p.id === pid);
                    if (found) setSelectedProduct(found);
                  }}
                />
                <DealShelves
                  products={CATALOG_PRODUCTS}
                  onOpenProduct={setSelectedProduct}
                />
              </>
            )}

            <CatalogSection
              products={CATALOG_PRODUCTS}
              serviceMode={serviceMode}
              activeDepartment={activeDepartment}
              searchQuery={searchQuery}
              onResetFilters={() => {
                setServiceMode('All');
                setActiveDepartment('For You');
                setSearchQuery('');
              }}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
              onOpenCompare={() => setIsCompareOpen(true)}
              onClearCompare={() => setCompareIds([])}
              onOpenProduct={setSelectedProduct}
              onQuickAdd={(p) => addItemToCart(p)}
              recentlyAddedId={recentlyAddedId}
            />
          </>
        )}

        {activeTab === 'you' && (
          <YouView
            selectedAddress={selectedAddress}
            onOpenAddressModal={() => setIsAddressOpen(true)}
            isPrimeMember={isPrimeMember}
            onOpenPrimeModal={() => setIsPrimeOpen(true)}
            walletBalance={walletBalance}
            wishlistProducts={wishlistProducts}
            onOpenProduct={setSelectedProduct}
            orders={orders}
            onBackToShop={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'wallet' && (
          <WalletView
            balance={walletBalance}
            transactions={walletTransactions}
            onAddMoney={handleAddMoney}
            onOpenQrModal={() => setIsQrOpen(true)}
            onPayBill={(label, amt) => {
              handleWalletDebit(label, amt);
            }}
          />
        )}

        {activeTab === 'menu' && (
          <MenuView
            products={CATALOG_PRODUCTS}
            onPickDepartment={(dept, mode = 'All') => {
              setServiceMode(mode);
              setActiveDepartment(dept);
              setActiveTab('home');
            }}
            onOpenPrimeModal={() => setIsPrimeOpen(true)}
            onOpenQrModal={() => setIsQrOpen(true)}
          />
        )}
      </main>

      <Footer
        onSelectDepartment={handleSelectDepartment}
        onOpenAccount={() => {
          setActiveTab('you');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <BottomTabNav
        activeTab={activeTab}
        onSelectTab={handleSelectBottomTab}
        cartCount={cartCount}
      />

      <ProductDetailModal
        product={selectedProduct}
        defaultPincode={selectedAddress.pincode}
        onClose={() => setSelectedProduct(null)}
        isSaved={
          selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
        }
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={(product, finish, size) =>
          addItemToCart(product, finish, size, true)
        }
        onBuyNow={(product, finish, size) =>
          addItemToCart(product, finish, size, true)
        }
      />

      <CompareModal
        isOpen={isCompareOpen}
        products={compareProducts}
        onClose={() => setIsCompareOpen(false)}
        onRemoveProduct={(id) =>
          setCompareIds((prev) => prev.filter((x) => x !== id))
        }
        onAddToBag={(p) => {
          addItemToCart(p, undefined, undefined, true);
          setIsCompareOpen(false);
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        selectedAddress={selectedAddress}
        isPrimeMember={isPrimeMember}
        walletBalance={walletBalance}
        onOpenAddressModal={() => setIsAddressOpen(true)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onViewOrders={() => setActiveTab('you')}
      />

      <AddressModal
        isOpen={isAddressOpen}
        onClose={() => setIsAddressOpen(false)}
        addresses={addresses}
        selectedAddressId={selectedAddress.id}
        onSelectAddress={setSelectedAddressId}
        onAddAddress={(addr) => {
          setAddresses((prev) => [addr, ...prev]);
          setSelectedAddressId(addr.id);
        }}
      />

      <PrimeModal
        isOpen={isPrimeOpen}
        onClose={() => setIsPrimeOpen(false)}
        isPrimeMember={isPrimeMember}
        onTogglePrime={() => setIsPrimeMember((v) => !v)}
      />

      <QrPayModal
        isOpen={isQrOpen}
        onClose={() => setIsQrOpen(false)}
        walletBalance={walletBalance}
        onPayMerchant={(merchant, amt) =>
          handleWalletDebit(`UPI Paid to ${merchant}`, amt)
        }
      />

      <AlexaSheet
        isOpen={isAlexaOpen}
        onClose={() => setIsAlexaOpen(false)}
        onRunSearch={(q) => {
          setServiceMode('All');
          setActiveDepartment('For You');
          setSearchQuery(q);
          setActiveTab('home');
        }}
        onJumpToOrders={() => setActiveTab('you')}
        onJumpToNow={() => {
          setServiceMode('Now');
          setActiveDepartment('For You');
          setActiveTab('home');
        }}
      />
    </div>
  );
}
