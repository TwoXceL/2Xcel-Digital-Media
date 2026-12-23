import React, { useState, useMemo, useEffect } from 'react';
import { 
  BagBoldDuotoneIcon, 
  BagCheckBoldDuotoneIcon,
  CartLarge4BoldDuotoneIcon,
  TrashBinTrashBoldDuotoneIcon,
  CodeSquareBoldDuotoneIcon, 
  BotBoldDuotoneIcon, 
  ShareBoldDuotoneIcon, 
  VideocameraRecordBoldDuotoneIcon, 
  ChartSquareBoldDuotoneIcon, 
  Routing2BoldDuotoneIcon, 
  LayersBoldDuotoneIcon, 
  MagnifierBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  ShieldCheckBoldDuotoneIcon, 
  FileDownloadBoldDuotoneIcon, 
  CloseCircleBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon, 
  CopyBoldDuotoneIcon, 
  StarsBoldDuotoneIcon, 
  CardBoldDuotoneIcon, 
  WalletMoneyBoldDuotoneIcon, 
  FileTextBoldDuotoneIcon 
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { Button } from './ui/button';
import { 
  DIGITAL_PRODUCTS, 
  STORE_CATEGORIES 
} from '../data/digitalStoreData';
import { DigitalProduct, DigitalProductCategory, ServiceId, CartItem } from '../types';
import { CheckoutSettlementModal } from './ui/pricing-9-utils/checkout-settlement-modal';

interface DigitalStoreViewProps {
  onReturnToHome?: () => void;
  onOpenBooking: () => void;
  onNavigateToService: (serviceId: ServiceId) => void;
  onNavigateToPricing: () => void;
}

export const DigitalStoreView: React.FC<DigitalStoreViewProps> = ({
  onOpenBooking,
  onNavigateToService,
  onNavigateToPricing,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<DigitalProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewProduct, setPreviewProduct] = useState<DigitalProduct | null>(null);
  const [selectedLicense, setSelectedLicense] = useState<'single' | 'agency'>('single');
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  // Settlement Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [productForCheckout, setProductForCheckout] = useState<DigitalProduct | null>(null);
  const [checkoutLicense, setCheckoutLicense] = useState<'single' | 'agency'>('single');

  // Completed Orders Simulation
  const [completedOrder, setCompletedOrder] = useState<{
    orderId: string;
    items: { product: DigitalProduct; license: 'single' | 'agency'; licenseKey: string }[];
  } | null>(null);

  // Multi-Item Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('2xcel_store_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartNotification, setCartNotification] = useState<string | null>(null);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('2xcel_store_cart', JSON.stringify(cartItems));
    } catch {
      // safe fallback
    }
  }, [cartItems]);

  const handleAddToCart = (product: DigitalProduct, license: 'single' | 'agency' = 'single') => {
    setCartItems((prev) => {
      const existsIndex = prev.findIndex((item) => item.product.id === product.id && item.license === license);
      if (existsIndex >= 0) {
        return prev; // already in cart
      }
      return [
        ...prev,
        {
          product,
          license,
          quantity: 1,
          addedAt: new Date().toISOString(),
        },
      ];
    });

    setCartNotification(`Added "${product.title}" to cart`);
    setTimeout(() => setCartNotification(null), 3000);
  };

  const handleRemoveFromCart = (productId: string, license: 'single' | 'agency') => {
    setCartItems((prev) => prev.filter((item) => !(item.product.id === productId && item.license === license)));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Cart total price calculations
  const cartTotalPrice = useMemo(() => {
    return cartItems.reduce((acc, item) => {
      const price = item.license === 'agency' && item.product.agencyPrice 
        ? item.product.agencyPrice 
        : item.product.price;
      return acc + price;
    }, 0);
  }, [cartItems]);

  const cartTotalItemsCount = cartItems.length;

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return DIGITAL_PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        product.title.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.features.some((f) => f.toLowerCase().includes(q)) ||
        product.compatibilityTags?.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  // Category Icon Mapping
  const getCategoryIcon = (catId: DigitalProductCategory) => {
    switch (catId) {
      case 'custom-web':
        return CodeSquareBoldDuotoneIcon;
      case 'ai-agents':
        return BotBoldDuotoneIcon;
      case 'prompt-library':
        return StarsBoldDuotoneIcon;
      case 'social-distribution':
        return ShareBoldDuotoneIcon;
      case 'video-paid-media':
        return VideocameraRecordBoldDuotoneIcon;
      case 'enterprise-strategy':
        return ChartSquareBoldDuotoneIcon;
      case 'automation':
        return Routing2BoldDuotoneIcon;
      case 'bi-templates':
        return LayersBoldDuotoneIcon;
      case 'all':
      default:
        return BagBoldDuotoneIcon;
    }
  };

  const handleOpenPreview = (product: DigitalProduct) => {
    setPreviewProduct(product);
    setSelectedLicense('single');
    setCopiedSnippet(false);
  };

  const handleStartCheckout = (product: DigitalProduct, license: 'single' | 'agency' = 'single') => {
    setProductForCheckout(product);
    setCheckoutLicense(license);
    setIsCheckoutOpen(true);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2200);
  };

  const handleCopyLicenseKey = (key: string) => {
    navigator.clipboard?.writeText(key);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2200);
  };

  const checkoutPrice = useMemo(() => {
    if (!productForCheckout) return 0;
    if (checkoutLicense === 'agency' && productForCheckout.agencyPrice) {
      return productForCheckout.agencyPrice;
    }
    return productForCheckout.price;
  }, [productForCheckout, checkoutLicense]);

  return (
    <div className="pt-24 sm:pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 sm:space-y-12 animate-fadeIn relative z-10">
      
      {/* TOP NAVIGATION CONTROLS ROW */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
        <button
          type="button"
          onClick={() => {
            if (onReturnToHome) {
              onReturnToHome();
            } else {
              window.location.hash = '';
            }
          }}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-[#FE5000] text-white font-bold text-[17px] transition-all cursor-pointer shadow-md group"
          aria-label="Return to Main Site"
        >
          <span className="text-[#FE5000] text-xl font-mono group-hover:-translate-x-1 transition-transform">&larr;</span>
          <span>Back to Main Site</span>
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="inline-flex sm:hidden items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FE5000] text-black font-extrabold text-[16px] shadow-lg shadow-[#FE5000]/25 cursor-pointer active:scale-95 transition-transform"
        >
          <CartLarge4BoldDuotoneIcon className="w-5 h-5 text-black" />
          <span>Cart ({cartTotalItemsCount})</span>
        </button>
      </div>

      {/* STORE HERO SECTION */}
      <div className="text-center space-y-6 max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-exo tracking-tight text-white digital-store-headline [text-wrap:balance]">
          Enterprise Digital Toolkits &amp; Production Blueprints
        </h1>
        <p className="text-[18px] sm:text-xl text-slate-300 digital-store-subheadline leading-relaxed max-w-3xl mx-auto text-center [text-wrap:balance]">
          Production-tested AI voice prompt architectures, Make and Zapier workflow blueprints, Looker Studio executive dashboards, and high-converting code starter kits. Built once, deployed instantly.
        </p>

        {/* Dedicated Search Input (Spacious, Zero Clipping) */}
        <div className="pt-2 max-w-2xl mx-auto">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 48 toolkits by keyword, platform, or file format..."
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-slate-900 border border-slate-700/80 text-white placeholder:text-slate-400 text-[17px] focus:outline-none focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] transition-colors shadow-lg digital-store-input"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <SolarMotionIcon icon={MagnifierBoldDuotoneIcon} size={22} color="#FE5000" motionType="none" />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Clear search"
              >
                <CloseCircleBoldDuotoneIcon className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Secondary Utility Controls Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
          <button
            onClick={() => setIsCartOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-[#FE5000] text-white font-bold text-[17px] flex items-center justify-center gap-2.5 cursor-pointer transition-colors shadow-md group"
          >
            <CartLarge4BoldDuotoneIcon className="w-5 h-5 text-[#FE5000]" />
            <span>Shopping Cart</span>
            {cartTotalItemsCount > 0 ? (
              <span className="px-2.5 py-0.5 rounded-full bg-[#FE5000] text-black text-sm font-black">
                {cartTotalItemsCount} {cartTotalItemsCount === 1 ? 'item' : 'items'}
              </span>
            ) : (
              <span className="text-slate-500 font-normal text-[15px]">Empty</span>
            )}
          </button>

          <button
            onClick={onNavigateToPricing}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-[#FE5000] text-slate-300 hover:text-white font-bold text-[17px] transition-colors cursor-pointer"
          >
            Custom Agency Builds &amp; Services &rarr;
          </button>
        </div>
      </div>

      {/* FLOATING CART NOTIFICATION TOAST */}
      {cartNotification && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-xl bg-[#071D49] border border-[#FE5000] shadow-[0_0_30px_rgba(254,80,0,0.35)] text-white flex items-center gap-3 animate-slideIn">
          <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-[#FE5000] shrink-0" />
          <span className="text-sm font-semibold">{cartNotification}</span>
          <button
            onClick={() => {
              setCartNotification(null);
              setIsCartOpen(true);
            }}
            className="ml-2 px-2.5 py-1 rounded bg-[#FE5000] text-black font-bold text-xs hover:bg-[#FE5000]/90 cursor-pointer"
          >
            View Cart
          </button>
        </div>
      )}

      {/* COMPLETED ORDER DOWNLOAD BANNER (DIRECT DRIVE FULFILLMENT) */}
      {completedOrder && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#071D49] to-black border border-[#FE5000]/50 text-left space-y-6 shadow-xl digital-store-order-banner">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={28} color="#FE5000" motionType="pulse" />
              <div>
                <h3 className="text-xl font-bold text-white banner-title">
                  Instant Fulfillment Vault: {completedOrder.items.length === 1 ? completedOrder.items[0].product.title : `${completedOrder.items.length} Production Toolkits Unlocked`}
                </h3>
                <p className="text-[17px] text-[#DFDFE3] banner-sub">
                  Order ID: {completedOrder.orderId} - Settled via Dual-Rail Checkout
                </p>
              </div>
            </div>
            <button
              onClick={() => setCompletedOrder(null)}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <CloseCircleBoldDuotoneIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            {completedOrder.items.map((itemRecord, oIdx) => (
              <div key={oIdx} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
                  <div>
                    <h4 className="text-lg font-bold text-white font-exo">{itemRecord.product.title}</h4>
                    <span className="text-xs uppercase tracking-wider text-[#FE5000] font-semibold">
                      {itemRecord.license === 'agency' ? 'Commercial Agency License' : 'Single Business License'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400">License Key:</span>
                    <code className="text-[#FE5000] font-mono text-sm font-bold bg-black/60 px-2.5 py-1 rounded border border-[#FE5000]/30">
                      {itemRecord.licenseKey}
                    </code>
                    <button
                      onClick={() => handleCopyLicenseKey(itemRecord.licenseKey)}
                      className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
                      title="Copy Key"
                    >
                      <CopyBoldDuotoneIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {itemRecord.product.deliverables.map((dItem, dIdx) => {
                    return (
                      <div
                        key={dIdx}
                        className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <FileDownloadBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                          <div className="text-sm font-medium text-white truncate max-w-[180px]">{dItem.fileName}</div>
                        </div>
                        <span className="text-xs text-slate-400 font-mono">{dItem.size}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REFINED HORIZONTAL CATEGORY NAVIGATION */}
      <div className="border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2.5 overflow-x-auto py-2 no-scrollbar">
          {STORE_CATEGORIES.map((cat) => {
            const IconComp = getCategoryIcon(cat.id);
            const isActive = selectedCategory === cat.id;
            const shortLabelMap: Record<string, string> = {
              'all': 'All Toolkits',
              'custom-web': 'Web Design & Code',
              'ai-agents': 'AI Voice & Chat',
              'prompt-library': 'Prompt Vault',
              'social-distribution': 'Social Media',
              'video-paid-media': 'Video & Paid Ads',
              'enterprise-strategy': 'Executive Strategy',
              'automation': 'Workflows & JSON',
              'bi-templates': 'BI Dashboards',
            };
            const labelText = shortLabelMap[cat.id] || cat.label;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl font-bold text-[17px] transition-all flex items-center gap-2 shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-slate-800 text-white border-[#FE5000] shadow-md shadow-[#FE5000]/15'
                    : 'bg-slate-950/70 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                <SolarMotionIcon
                  icon={IconComp}
                  size={18}
                  color={isActive ? '#FE5000' : '#94A3B8'}
                  motionType="none"
                />
                <span>{labelText}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  isActive ? 'bg-[#FE5000]/20 text-[#FE5000]' : 'bg-slate-800 text-slate-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* RESULTS HEADER & COUNTER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-slate-300 text-[17px] border-b border-slate-800/80 pb-4 pt-1">
        <div>
          Showing <span className="text-white font-bold">{filteredProducts.length}</span> of {DIGITAL_PRODUCTS.length} production toolkits
          {searchQuery && <span className="text-slate-400"> matching &quot;{searchQuery}&quot;</span>}
        </div>
        <div className="flex flex-wrap items-center gap-6 text-slate-400 text-[17px]">
          <span className="flex items-center gap-2">
            <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-[#FE5000]" />
            <span>100% Instant Digital Access</span>
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheckBoldDuotoneIcon className="w-5 h-5 text-[#FE5000]" />
            <span>Single &amp; Commercial Rights</span>
          </span>
        </div>
      </div>

      {/* 48 PRODUCTS CATALOG GRID (EXACTLY 2 COMPLETE ROWS OF 3 PER CATEGORY) */}
      {filteredProducts.length === 0 ? (
        <div className="p-16 text-center rounded-3xl bg-slate-900/40 border border-slate-800 space-y-4 digital-store-empty">
          <SolarMotionIcon icon={MagnifierBoldDuotoneIcon} size={48} color="#FE5000" motionType="float" />
          <h3 className="text-2xl font-bold text-white empty-title">No toolkits found</h3>
          <p className="text-[17px] text-slate-400 max-w-md mx-auto empty-desc">
            Try adjusting your search criteria or switch to another category tab above.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="px-6 py-2.5 rounded-xl bg-[#FE5000] text-black font-bold text-[17px] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProducts.map((product) => {
            const CategoryIcon = getCategoryIcon(product.category);

            return (
              <div
                key={product.id}
                className="p-8 sm:p-9 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-between shadow-xl digital-store-card h-full"
              >
                {/* CARD BODY */}
                <div className="space-y-6">
                  {/* CATEGORY & BADGE ROW */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[17px] font-bold uppercase tracking-wider text-[#FE5000]">
                      <SolarMotionIcon icon={CategoryIcon} size={20} color="#FE5000" motionType="none" />
                      <span>{product.category.replace('-', ' ')}</span>
                    </div>

                    {product.badge && (
                      <span className="px-3.5 py-1 rounded-full text-[17px] font-semibold bg-slate-800 text-slate-300 border border-slate-700 product-badge">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* HEADLINE TITLE */}
                  <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug card-title">
                    {product.title}
                  </h3>

                  {/* PLAIN ENGLISH OUTCOME DESCRIPTION */}
                  <p className="text-[18px] text-slate-300 leading-relaxed card-desc">
                    {product.tagline}
                  </p>

                  {/* DIGITAL DELIVERY PACKAGE BOX */}
                  <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2.5 text-[17px] font-bold text-white">
                      <FileDownloadBoldDuotoneIcon className="w-5 h-5 text-[#FE5000] shrink-0" />
                      <span>Delivery Package:</span>
                    </div>
                    <div className="text-[17px] text-slate-300 leading-relaxed pl-7.5">
                      {product.deliverables.map(d => `${d.format} (${d.size})`).join(' + ')}
                    </div>
                    {product.compatibilityTags && product.compatibilityTags.length > 0 && (
                      <div className="text-[17px] text-slate-400 pl-7.5">
                        Verified compatibility: {product.compatibilityTags.slice(0, 3).join(', ')}
                      </div>
                    )}
                  </div>
                </div>

                {/* CARD FOOTER: PRICING & ACTIONS */}
                <div className="pt-8 mt-8 border-t border-slate-800/80 space-y-5 card-footer">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                    <div>
                      <div className="text-3xl sm:text-4xl font-black text-white font-exo price-main">
                        {product.formattedPrice}
                      </div>
                      <div className="text-[17px] text-slate-400 mt-1 price-crypto">
                        {product.price} USDT · Single Business License
                      </div>
                    </div>

                    {product.agencyPrice && (
                      <div className="sm:text-right">
                        <div className="text-xl sm:text-2xl font-bold text-slate-300 agency-price-main">
                          {product.formattedAgencyPrice}
                        </div>
                        <div className="text-[17px] text-slate-400 mt-1">
                          {product.agencyPrice} USDT · Commercial Agency
                        </div>
                      </div>
                    )}
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => handleOpenPreview(product)}
                      className="px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-[17px] transition-colors flex items-center justify-center gap-2 cursor-pointer border border-slate-700 preview-btn"
                    >
                      <FileTextBoldDuotoneIcon className="w-5 h-5 text-slate-400" />
                      <span>Preview Details</span>
                    </button>

                    <button
                      onClick={() => handleAddToCart(product, 'single')}
                      className={`px-6 py-3.5 rounded-xl font-bold text-[17px] transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                        cartItems.some(i => i.product.id === product.id && i.license === 'single')
                          ? 'bg-slate-800 text-[#FE5000] border border-[#FE5000]/60'
                          : 'bg-[#FE5000] hover:bg-[#FE5000]/90 text-black'
                      }`}
                    >
                      {cartItems.some(i => i.product.id === product.id && i.license === 'single') ? (
                        <>
                          <BagCheckBoldDuotoneIcon className="w-5 h-5 text-[#FE5000]" />
                          <span>In Cart</span>
                        </>
                      ) : (
                        <>
                          <CartLarge4BoldDuotoneIcon className="w-5 h-5 text-black" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* INTERACTIVE PRODUCT PREVIEW DRAWER / MODAL */}
      {previewProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md p-3 sm:p-6 flex items-start sm:items-center justify-center animate-fadeIn modal-backdrop">
          <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-4xl w-full flex flex-col max-h-[92vh] sm:max-h-[88vh] shadow-2xl relative overflow-hidden digital-store-modal">
            
            {/* FIXED MODAL HEADER */}
            <div className="shrink-0 px-6 sm:px-8 py-5 border-b border-slate-800 bg-slate-900/95 backdrop-blur-md flex items-start justify-between gap-4 modal-header">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider font-bold text-[#FE5000]">
                  {previewProduct.category.replace('-', ' ')} Toolkit
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white font-exo leading-tight modal-title">
                  {previewProduct.title}
                </h2>
              </div>
              <button
                onClick={() => setPreviewProduct(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white cursor-pointer transition-colors shrink-0 modal-close-btn"
                aria-label="Close Preview"
              >
                <CloseCircleBoldDuotoneIcon className="w-6 h-6" />
              </button>
            </div>

            {/* SCROLLABLE MODAL BODY */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6 overscroll-contain modal-body">
              {/* DESCRIPTION */}
              <p className="text-[17px] text-slate-300 leading-relaxed modal-desc">
                {previewProduct.description}
              </p>

              {/* FILE MANIFEST DELIVERABLES */}
              <div className="space-y-3">
                <h4 className="text-sm uppercase tracking-wider font-bold text-slate-400 section-subheading">Included Digital Files & Assets</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {previewProduct.deliverables.map((item, dIdx) => (
                    <div
                      key={dIdx}
                      className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-3 modal-file-card"
                    >
                      <FileDownloadBoldDuotoneIcon className="w-5 h-5 text-[#FE5000] shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <div className="text-white font-bold text-[17px] file-name">{item.fileName}</div>
                        <div className="text-xs text-slate-400 file-meta">{item.format} ({item.size})</div>
                        {item.description && (
                          <div className="text-xs text-slate-400 pt-0.5 file-desc">{item.description}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SAMPLE SNIPPET PREVIEW (CODE / PROMPT / SPEC) */}
              {previewProduct.sampleSnippet && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider font-bold text-slate-400 section-subheading">
                      Asset Preview: {previewProduct.sampleSnippet.title}
                    </span>
                    <button
                      onClick={() => handleCopyCode(previewProduct.sampleSnippet!.code)}
                      className="text-xs text-[#FE5000] hover:text-[#FE5000]/80 flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      <CopyBoldDuotoneIcon className="w-3.5 h-3.5" />
                      {copiedSnippet ? 'Copied to Clipboard!' : 'Copy Snippet'}
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs sm:text-sm overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-48 modal-snippet">
                    <code>{previewProduct.sampleSnippet.code}</code>
                  </pre>
                </div>
              )}

              {/* LICENSE SELECTOR */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm uppercase tracking-wider font-bold text-slate-400 section-subheading">Select Your Deployment License</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setSelectedLicense('single')}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all modal-license-btn ${
                      selectedLicense === 'single'
                        ? 'bg-[#FE5000]/10 border-[#FE5000] shadow-md shadow-[#FE5000]/10 active-license'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-[17px] license-title">Single Business License</span>
                      <div className="text-right">
                        <span className="text-lg font-black text-white font-exo license-usd">{previewProduct.formattedPrice}</span>
                        <span className="text-sm font-bold text-slate-300 block font-mono-code license-crypto">{previewProduct.price} USDT</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 pt-1.5 license-desc">Use within one internal business or personal project.</p>
                  </button>

                  {previewProduct.agencyPrice && (
                    <button
                      type="button"
                      onClick={() => setSelectedLicense('agency')}
                      className={`p-4 rounded-xl border text-left cursor-pointer transition-all modal-license-btn ${
                        selectedLicense === 'agency'
                          ? 'bg-[#FE5000]/10 border-[#FE5000] shadow-md shadow-[#FE5000]/10 active-license'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-[17px] license-title">Commercial Agency License</span>
                        <div className="text-right">
                          <span className="text-lg font-black text-white font-exo license-usd">{previewProduct.formattedAgencyPrice}</span>
                          <span className="text-sm font-bold text-slate-300 block font-mono-code license-crypto">{previewProduct.agencyPrice} USDT</span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-400 pt-1.5 license-desc">Deploy across unlimited client accounts and commercial projects.</p>
                    </button>
                  )}
                </div>
              </div>

              {/* BUILT-IN HIGH TICKET UPSELL BANNER */}
              {previewProduct.upsellTitle && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#071D49] to-slate-900 border border-[#FE5000]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 modal-upsell">
                  <div className="space-y-1">
                    <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FE5000]">
                      Want 2XceL To Build &amp; Manage This For You?
                    </div>
                    <div className="text-[17px] font-bold text-white upsell-title">{previewProduct.upsellTitle}</div>
                    <p className="text-sm text-slate-300 max-w-md upsell-desc">{previewProduct.upsellDescription}</p>
                  </div>
                  <Button
                    onClick={() => {
                      setPreviewProduct(null);
                      if (previewProduct.upsellServiceId) {
                        onNavigateToService(previewProduct.upsellServiceId);
                      } else {
                        onOpenBooking();
                      }
                    }}
                    variant="outline"
                    className="px-4 py-2 text-sm font-bold border-[#FE5000] text-white hover:bg-[#FE5000]/10 shrink-0 cursor-pointer"
                  >
                    Consult Specialists &rarr;
                  </Button>
                </div>
              )}
            </div>

            {/* FIXED MODAL FOOTER */}
            <div className="shrink-0 px-6 sm:px-8 py-4 border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4 modal-footer">
              <div>
                <span className="text-sm text-slate-400 block font-medium footer-label">Total Due</span>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-black text-white font-exo footer-total-usd">
                    {selectedLicense === 'agency' && previewProduct.agencyPrice
                      ? previewProduct.formattedAgencyPrice
                      : previewProduct.formattedPrice}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-white font-mono-code bg-slate-800 border border-slate-700 px-2.5 py-0.5 rounded-lg flex items-center gap-1.5 footer-crypto-pill">
                    <WalletMoneyBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                    <span>
                      {selectedLicense === 'agency' && previewProduct.agencyPrice
                        ? `${previewProduct.agencyPrice} USDT`
                        : `${previewProduct.price} USDT`}
                    </span>
                  </span>
                </div>
                <span className="text-sm text-slate-400 block mt-0.5 footer-settle-notes">Secure settlement via Card, PayPal, or USDT / USDC</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Button
                  onClick={() => setPreviewProduct(null)}
                  variant="outline"
                  className="px-4 py-3 rounded-xl border-slate-700 text-slate-300 hover:text-white text-[17px] cursor-pointer footer-cancel-btn"
                >
                  Cancel
                </Button>
                <button
                  onClick={() => {
                    const prod = previewProduct;
                    const lic = selectedLicense;
                    handleAddToCart(prod, lic);
                    setPreviewProduct(null);
                  }}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-[17px] border border-slate-700 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <CartLarge4BoldDuotoneIcon className="w-5 h-5 text-[#FE5000]" />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={() => {
                    const prod = previewProduct;
                    const lic = selectedLicense;
                    setPreviewProduct(null);
                    handleStartCheckout(prod, lic);
                  }}
                  className="px-6 py-3 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-black text-[17px] shadow-lg shadow-[#FE5000]/25 transition-all cursor-pointer flex items-center justify-center gap-2 footer-settle-btn"
                >
                  <CardBoldDuotoneIcon className="w-5 h-5 text-black" />
                  <span>Buy Now</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* MULTI-ITEM CART SLIDE-OVER DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md flex justify-end animate-fadeIn">
          <div className="w-full max-w-lg bg-[#071D49] border-l-2 border-[#FE5000]/50 h-full flex flex-col shadow-2xl relative text-white animate-slideIn">
            
            {/* CART HEADER */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#FE5000]/20 text-[#FE5000] border border-[#FE5000]/40">
                  <CartLarge4BoldDuotoneIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-exo text-white">Your Toolkits Cart</h3>
                  <span className="text-xs text-[#DFDFE3]">
                    {cartTotalItemsCount} {cartTotalItemsCount === 1 ? 'item' : 'items'} selected
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <CloseCircleBoldDuotoneIcon className="w-6 h-6" />
              </button>
            </div>

            {/* CART ITEMS LIST */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto text-slate-500">
                    <CartLarge4BoldDuotoneIcon className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Your cart is empty</h4>
                  <p className="text-[17px] text-[#DFDFE3] max-w-xs mx-auto">
                    Browse the 48 enterprise blueprints above and add toolkits to unlock instant digital access.
                  </p>
                </div>
              ) : (
                cartItems.map((item, idx) => {
                  const itemPrice = item.license === 'agency' && item.product.agencyPrice 
                    ? item.product.agencyPrice 
                    : item.product.price;

                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-black/50 border border-white/10 flex items-start justify-between gap-3 hover:border-[#FE5000]/50 transition-all"
                    >
                      <div className="space-y-1.5 flex-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#FE5000]">
                          {item.license === 'agency' ? 'Commercial Agency License' : 'Single Business License'}
                        </span>
                        <h4 className="text-[17px] font-bold text-white leading-tight">{item.product.title}</h4>
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-lg font-bold text-white font-exo">${itemPrice.toLocaleString()} USD</span>
                          <span className="text-xs font-mono text-[#FE5000] bg-[#FE5000]/10 px-2 py-0.5 rounded border border-[#FE5000]/30">
                            {itemPrice} USDT
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRemoveFromCart(item.product.id, item.license)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 cursor-pointer transition-colors"
                        title="Remove from cart"
                      >
                        <TrashBinTrashBoldDuotoneIcon className="w-5 h-5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* CART FOOTER */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-black/60 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#DFDFE3]">
                    <span>Deliverable Access</span>
                    <span className="text-[#FE5000] font-bold">Instant Download & License Key</span>
                  </div>
                  <div className="flex items-baseline justify-between pt-2 border-t border-white/10">
                    <span className="text-lg font-bold text-white">Cart Total:</span>
                    <div className="text-right">
                      <div className="text-2xl font-black text-white font-exo">
                        ${cartTotalPrice.toLocaleString()} USD
                      </div>
                      <div className="text-xs text-[#FE5000] font-mono font-bold">
                        {cartTotalPrice} USDT
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={handleClearCart}
                    className="w-1/3 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300 hover:text-white font-bold text-[17px] transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setProductForCheckout(null);
                      setIsCheckoutOpen(true);
                    }}
                    className="w-2/3 py-3 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold text-[17px] transition-all shadow-lg shadow-[#FE5000]/25 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <CardBoldDuotoneIcon className="w-5 h-5 text-black" />
                    <span>Checkout ({cartTotalItemsCount})</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* DUAL-RAIL CHECKOUT SETTLEMENT MODAL (PAYPAL & COINBASE CRYPTO) */}
      {isCheckoutOpen && (productForCheckout || cartItems.length > 0) && (
        <CheckoutSettlementModal
          isOpen={isCheckoutOpen}
          onClose={() => {
            setIsCheckoutOpen(false);
            setProductForCheckout(null);
          }}
          oneTimeTotal={productForCheckout ? checkoutPrice : cartTotalPrice}
          upfrontDeposit={productForCheckout ? checkoutPrice : cartTotalPrice}
          completionBalance={0}
          monthlyTotal={0}
          isAnnualContract={false}
          selectedItems={
            productForCheckout
              ? [
                  {
                    name: productForCheckout.title,
                    type: checkoutLicense === 'agency' ? 'Commercial Agency License' : 'Single Business License',
                    desc: productForCheckout.tagline,
                  },
                ]
              : cartItems.map((c) => ({
                  name: c.product.title,
                  type: c.license === 'agency' ? 'Commercial Agency License' : 'Single Business License',
                  desc: c.product.tagline,
                }))
          }
          initialPaymentMethod="paypal"
          settlementType="digital_product"
        />
      )}

    </div>
  );
};
