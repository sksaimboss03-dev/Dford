import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Heart,
  Leaf,
  Menu,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
  User,
  X,
} from 'lucide-react';
import { AccountOrdersModal } from './components/AccountOrdersModal.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { CartPage } from './components/CartPage.tsx';
import { CheckoutModal } from './components/CheckoutModal.tsx';
import { ContactModal } from './components/ContactModal.tsx';
import { DfordLogo } from './components/DfordLogo.tsx';
import { PolicyPages, type PolicyRoute } from './components/PolicyPages.tsx';
import { ProductCard } from './components/ProductCard.tsx';
import { ProductDetailModal } from './components/ProductDetailModal.tsx';
import { ProductVisual } from './components/ProductVisual.tsx';
import { ReviewSubmissionModal } from './components/ReviewSubmissionModal.tsx';
import { SideMenuDrawer } from './components/SideMenuDrawer.tsx';
import { SocialBubbles } from './components/SocialBubbles.tsx';
import { CATEGORIES, HERO_IMAGE, PRODUCTS } from './data/catalog.ts';
import type {
  CartItem,
  CartTotals,
  CategoryId,
  CollectionTab,
  OrderRecord,
  Product,
  ProductReview,
  SessionBootstrap,
} from './types.ts';

type AppRoute = '/' | '/cart' | PolicyRoute;

function normalizePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/cart' ||
    clean === '/shipping-delivery' ||
    clean === '/returns-exchanges' ||
    clean === '/faqs'
  ) {
    return clean;
  }
  return '/';
}

gsap.registerPlugin(ScrollTrigger);

const PROMO_SLIDES = [
  {
    id: 'archive-sale',
    text: 'Comfort & Recovery Event — Save up to 40% + Extra 20% Off with Code D4RD',
    cta: 'Shop Flash Deals',
    target: '#flash-deals',
  },
  {
    id: 'free-delivery',
    text: 'Complimentary Express Delivery on all comfort & massage essentials over $100',
    cta: 'Explore Collection',
    target: '#curated-collection',
  },
  {
    id: 'flash-offer',
    text: 'Flash Offer: Deep Tissue Percussion Massage Gun & Heated Neck Massager deals live now',
    cta: 'View Deals',
    target: '#flash-deals',
  },
  {
    id: 'new-arrivals',
    text: 'New Arrivals: Warm Compress Eye Massager & Orthopedic Cervical Pillow now in stock',
    cta: 'Discover New',
    target: '#curated-collection',
  },
];

const EMPTY_TOTALS: CartTotals = {
  itemCount: 0,
  subtotal: 0,
  originalSubtotal: 0,
  savings: 0,
  couponCode: null,
  couponDiscount: 0,
  shipping: 0,
  freeShippingThreshold: 100,
  total: 0,
};

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const categoryMenuRef = useRef<HTMLDivElement | null>(null);
  const helpMenuRef = useRef<HTMLDivElement | null>(null);

  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [totals, setTotals] = useState<CartTotals>(EMPTY_TOTALS);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [storefrontCouponInput, setStorefrontCouponInput] = useState('');
  const [storefrontCouponError, setStorefrontCouponError] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState<string | null>(null);

  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [promoIndex, setPromoIndex] = useState(0);
  const [showPromoBar, setShowPromoBar] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [helpMenuOpen, setHelpMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeCollectionTab, setActiveCollectionTab] = useState<CollectionTab>('featured');
  const [sortBy, setSortBy] = useState<'curated' | 'price-asc' | 'price-desc' | 'rating'>('curated');

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [reviewModal, setReviewModal] = useState<{
    open: boolean;
    product: Product | null;
    orderId: string | null;
  }>({ open: false, product: null, orderId: null });
  const [accountModal, setAccountModal] = useState<{ open: boolean; tab: 'orders' | 'wishlist' }>({
    open: false,
    tab: 'orders',
  });

  const navigate = (path: string) => {
    const next = normalizePath(path);
    if (typeof window !== 'undefined' && window.location.pathname !== next) {
      window.history.pushState({}, '', next);
    }
    setCurrentRoute(next);
    setCategoryMenuOpen(false);
    setHelpMenuOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [checkoutState, setCheckoutState] = useState<{
    open: boolean;
    mode: 'cart' | 'direct';
    directProduct: { product: Product; variant: string; quantity: number } | null;
  }>({
    open: false,
    mode: 'cart',
    directProduct: null,
  });

  const [newsletterInput, setNewsletterInput] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'saving' | 'done' | 'error'>('idle');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [countdownSeconds, setCountdownSeconds] = useState(8 * 3600 + 24 * 60 + 52);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!categoryMenuOpen && !helpMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(target)) {
        setCategoryMenuOpen(false);
      }
      if (helpMenuRef.current && !helpMenuRef.current.contains(target)) {
        setHelpMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCategoryMenuOpen(false);
        setHelpMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [categoryMenuOpen, helpMenuOpen]);

  // Bootstrap server-side session cart, wishlist, and orders
  useEffect(() => {
    let active = true;
    fetch('/api/bootstrap')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SessionBootstrap | null) => {
        if (!active || !data) return;
        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
        setCart(data.cart ?? []);
        setTotals(data.totals ?? EMPTY_TOTALS);
        setCouponCode(data.couponCode ?? null);
        setWishlist(data.wishlist ?? []);
        setOrders(data.orders ?? []);
        setReviews(data.reviews ?? []);
        setNewsletterEmail(data.newsletterEmail ?? null);
      })
      .catch(() => {
        // Fallback smoothly to local initial catalog state if offline
      });
    return () => {
      active = false;
    };
  }, []);

  // Auto-sliding promotional banner
  useEffect(() => {
    if (!showPromoBar) return;
    const interval = window.setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [showPromoBar]);

  // Flash deal ticking countdown
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 8 * 3600 + 24 * 60 + 52));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // GSAP Entrance & ScrollTrigger Choreography
  useEffect(() => {
    if (currentRoute !== '/') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gsap-hero-media', {
        scale: 1.03,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.gsap-reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [currentRoute]);

  const hours = String(Math.floor(countdownSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((countdownSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(countdownSeconds % 60).padStart(2, '0');

  const productsWithReviews = useMemo(() => {
    return products.map((product) => {
      const added = reviews.filter((r) => r.productId === product.id);
      if (added.length === 0) return product;
      const totalCount = product.reviewsCount + added.length;
      const weightedRating =
        (product.rating * product.reviewsCount + added.reduce((sum, r) => sum + r.rating, 0)) /
        totalCount;
      return {
        ...product,
        rating: Math.round(weightedRating * 10) / 10,
        reviewsCount: totalCount,
      };
    });
  }, [products, reviews]);

  const flashDeals = useMemo(
    () => productsWithReviews.filter((p) => p.isFlashDeal),
    [productsWithReviews]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return productsWithReviews.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [productsWithReviews, searchQuery]);

  const curatedProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = productsWithReviews.filter((p) => {
      const matchesTab = activeCategory !== 'all' || q ? true : p.collections.includes(activeCollectionTab);
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesTab && matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [productsWithReviews, activeCategory, activeCollectionTab, searchQuery, sortBy]);

  const wishlistProducts = useMemo(
    () => productsWithReviews.filter((p) => wishlist.includes(p.id)),
    [productsWithReviews, wishlist]
  );

  // Cart & Order Handlers
  const handleAddToCart = async (product: Product, variant?: string, quantity = 1) => {
    const chosenVariant = variant || product.variants[0];
    try {
      const res = await fetch('/api/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, variant: chosenVariant, quantity }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data?.error || 'Could not add item to bag');
        return;
      }
      setCart(data.cart);
      setTotals(data.totals);
      showToast(`${product.name} added to your bag`);
    } catch {
      showToast('Network error — please try adding to bag again');
    }
  };

  const handleUpdateQty = async (itemKey: string, quantity: number) => {
    try {
      const res = await fetch('/api/cart/update', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemKey, quantity }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data?.error || 'Could not update quantity');
        return;
      }
      setCart(data.cart);
      setTotals(data.totals);
    } catch {
      showToast('Network error — unable to update quantity');
    }
  };

  const handleRemoveItem = async (itemKey: string) => {
    try {
      const res = await fetch('/api/cart/remove', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemKey }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data?.error || 'Could not remove item');
        return;
      }
      setCart(data.cart);
      setTotals(data.totals);
      showToast('Item removed from bag');
    } catch {
      showToast('Network error — unable to remove item');
    }
  };

  const handleClearCart = async () => {
    try {
      const res = await fetch('/api/cart/clear', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        showToast(data?.error || 'Could not clear shopping bag');
        return;
      }
      setCart(data.cart);
      setTotals(data.totals);
      showToast('Shopping bag cleared');
    } catch {
      showToast('Network error — unable to clear bag');
    }
  };

  const handleApplyCoupon = async (code: string): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/coupon/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data?.error || 'Invalid coupon code.' };
      }
      setCouponCode(data.couponCode);
      setCart(data.cart);
      setTotals(data.totals);
      showToast(`Coupon ${data.couponCode} applied (20% off)`);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Unable to apply coupon right now.' };
    }
  };

  const handleRemoveCoupon = async () => {
    try {
      const res = await fetch('/api/coupon/remove', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        showToast(data?.error || 'Could not remove coupon');
        return;
      }
      setCouponCode(null);
      setCart(data.cart);
      setTotals(data.totals);
      showToast('Coupon removed');
    } catch {
      showToast('Network error — unable to remove coupon');
    }
  };

  const handleToggleWishlist = async (productId: string) => {
    try {
      const res = await fetch('/api/wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data?.error || 'Could not update wishlist');
        return;
      }
      setWishlist(data.wishlist);
      const isNowSaved = data.wishlist.includes(productId);
      showToast(isNowSaved ? 'Saved to your wishlist' : 'Removed from wishlist');
    } catch {
      showToast('Network error — unable to update wishlist');
    }
  };

  const handleOrderNow = (product: Product, variant?: string, quantity = 1) => {
    setCheckoutState({
      open: true,
      mode: 'direct',
      directProduct: {
        product,
        variant: variant || product.variants[0],
        quantity,
      },
    });
  };

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterInput.trim()) return;
    setNewsletterStatus('saving');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterInput.trim() }),
      });
      if (!res.ok) throw new Error('Invalid email');
      const data = await res.json();
      setNewsletterEmail(data.newsletterEmail);
      setNewsletterStatus('done');
      setNewsletterInput('');
      showToast('Welcome to the DFORD Journal');
    } catch {
      setNewsletterStatus('error');
    }
  };

  const scrollToSection = (sectionId: string, category?: CategoryId, tab?: CollectionTab) => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setCurrentRoute('/');
    if (category) setActiveCategory(category);
    if (tab) setActiveCollectionTab(tab);
    setCategoryMenuOpen(false);
    setHelpMenuOpen(false);
    setMobileMenuOpen(false);

    window.requestAnimationFrame(() => {
      const el = document.querySelector(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const isPolicyRoute =
    currentRoute === '/shipping-delivery' ||
    currentRoute === '/returns-exchanges' ||
    currentRoute === '/faqs';

  return (
    <div
      ref={rootRef}
      className={`min-h-screen ${isPolicyRoute ? 'bg-[#090A0B] text-zinc-100' : 'bg-white text-[#14231C]'}`}
    >
      {/* Top Auto-Sliding Promotional Bar (<= 36px) */}
      {showPromoBar && (
        <div
          className={`relative z-40 flex min-h-[32px] items-center justify-between px-3 py-1 text-[11px] sm:h-9 sm:px-6 sm:text-xs ${
            isPolicyRoute
              ? 'border-b border-zinc-800 bg-[#050506] text-zinc-200'
              : 'bg-[#0B3D2E] text-[#EEF5F0]'
          }`}
        >
          <button
            type="button"
            onClick={() => setPromoIndex((i) => (i - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length)}
            aria-label="Previous offer"
            className="hidden h-6 w-6 items-center justify-center rounded text-[#CFE0D5] transition-colors hover:text-white sm:flex"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-2 truncate px-1 text-center sm:gap-2.5 sm:px-2">
            <span className="truncate font-medium tracking-wide">{PROMO_SLIDES[promoIndex].text}</span>
            <a
              href={PROMO_SLIDES[promoIndex].target}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(PROMO_SLIDES[promoIndex].target);
              }}
              className="hidden shrink-0 font-semibold text-white underline decoration-[#84B697] underline-offset-4 hover:text-[#D5EAD9] sm:inline"
            >
              {PROMO_SLIDES[promoIndex].cta}
            </a>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPromoIndex((i) => (i + 1) % PROMO_SLIDES.length)}
              aria-label="Next offer"
              className="hidden h-6 w-6 items-center justify-center rounded text-[#CFE0D5] transition-colors hover:text-white sm:flex"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setShowPromoBar(false)}
              aria-label="Dismiss announcement"
              className="flex h-6 w-6 items-center justify-center rounded text-[#CFE0D5] transition-colors hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Sticky Header with Official Transparent DF Logo in Top-Left */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
          isPolicyRoute
            ? 'border-zinc-800 bg-[#0B0C0E]/95 text-zinc-100'
            : 'border-[#E7ECE8] bg-white/95 text-[#14231C]'
        }`}
      >
        {/* Primary Header Row */}
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-2.5 lg:gap-8 lg:px-8">
          {/* Top-Left Brand Logo (Nike / Apple style) */}
          <DfordLogo
            surface={isPolicyRoute ? 'dark' : 'light'}
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
              navigate('/');
            }}
          />

          {/* Search Bar */}
          <div className="relative hidden max-w-xl flex-1 md:block">
            <div
              className={`flex items-center rounded-full border px-4 py-2 transition-colors ${
                isPolicyRoute
                  ? 'border-zinc-800 bg-zinc-900/90 focus-within:border-zinc-500 focus-within:bg-zinc-900'
                  : 'border-[#DDE4DE] bg-[#FAFBF9] focus-within:border-[#0B3D2E] focus-within:bg-white'
              }`}
            >
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentRoute !== '/') navigate('/');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    scrollToSection('#curated-collection');
                  }
                }}
                placeholder="Discover your next favorite..."
                aria-label="Search DFORD catalog"
                className={`w-full bg-transparent text-sm focus:outline-none ${
                  isPolicyRoute
                    ? 'text-zinc-100 placeholder-zinc-500'
                    : 'text-[#14231C] placeholder-[#7B8A82]'
                }`}
              />
              <button
                type="button"
                onClick={() => scrollToSection('#curated-collection')}
                aria-label="Run search"
                className={`ml-2 transition-colors ${
                  isPolicyRoute ? 'text-zinc-400 hover:text-white' : 'text-[#145A32] hover:text-[#0B3D2E]'
                }`}
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-[#DCE5DD] bg-white text-[#14231C] shadow-xl">
                {searchResults.length === 0 ? (
                  <p className="px-4 py-3 text-xs text-[#5C6B63]">
                    No essentials matching “{searchQuery}”.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#EEF2EE]">
                    {searchResults.slice(0, 5).map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            setInspectedProduct(item);
                            setSearchFocused(false);
                          }}
                          className="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-[#F5F8F5]"
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 overflow-hidden rounded bg-[#F5F3ED]">
                              <ProductVisual
                                image={item.image}
                                illustrationKey={item.illustrationKey}
                                alt={item.name}
                              />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#14231C]">{item.name}</p>
                              <p className="text-[11px] text-[#5C6B63]">{item.categoryLabel}</p>
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-[#0B3D2E] tabular-nums">
                            ${item.price.toFixed(2)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Account, Wishlist, My Bag */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <button
              type="button"
              onClick={() => setAccountModal({ open: true, tab: 'orders' })}
              aria-label="Account and Order History"
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
                isPolicyRoute
                  ? 'text-zinc-200 hover:bg-zinc-800 hover:text-white'
                  : 'text-[#14231C] hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
              }`}
            >
              <User className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setAccountModal({ open: true, tab: 'wishlist' })}
              aria-label="Saved Wishlist"
              className={`relative flex h-8 w-8 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
                isPolicyRoute
                  ? 'text-zinc-200 hover:bg-zinc-800 hover:text-white'
                  : 'text-[#14231C] hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
              }`}
            >
              <Heart className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#145A32] px-1 text-[10px] font-semibold text-white tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <div
              className={`h-4 w-px sm:h-5 ${isPolicyRoute ? 'bg-zinc-800' : 'bg-[#E3E8E4]'}`}
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Open Shopping Bag"
              className={`relative inline-flex items-center gap-2 rounded-full px-2 py-1.5 text-sm font-medium transition-colors sm:px-2.5 ${
                isPolicyRoute
                  ? 'text-zinc-100 hover:bg-zinc-800'
                  : 'text-[#14231C] hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
              }`}
            >
              <span className="relative flex items-center">
                <ShoppingBag className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />
                <span
                  className={`absolute -right-2 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-semibold tabular-nums ${
                    isPolicyRoute ? 'bg-zinc-100 text-zinc-950' : 'bg-[#0B3D2E] text-white'
                  }`}
                >
                  {totals.itemCount}
                </span>
              </span>
              <span className="hidden whitespace-nowrap text-xs font-semibold sm:inline">My Bag</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Open side menu"
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
                isPolicyRoute
                  ? 'text-zinc-100 hover:bg-zinc-800'
                  : 'text-[#14231C] hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
              }`}
            >
              {mobileMenuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div
          className={`relative border-t px-3 py-2 md:hidden ${
            isPolicyRoute ? 'border-zinc-800/80 bg-[#0B0C0E]' : 'border-[#F0F3F0] bg-white'
          }`}
        >
          <div
            className={`flex items-center rounded-full border px-3.5 py-1.5 transition-colors ${
              isPolicyRoute
                ? 'border-zinc-800 bg-zinc-900/90 focus-within:border-zinc-500'
                : 'border-[#DDE4DE] bg-[#FAFBF9] focus-within:border-[#0B3D2E] focus-within:bg-white'
            }`}
          >
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentRoute !== '/') navigate('/');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  scrollToSection('#curated-collection');
                }
              }}
              placeholder="Search massage guns, neck relief..."
              aria-label="Search DFORD catalog on mobile"
              className={`w-full bg-transparent text-[13px] focus:outline-none ${
                isPolicyRoute
                  ? 'text-zinc-100 placeholder-zinc-500'
                  : 'text-[#14231C] placeholder-[#7B8A82]'
              }`}
            />
            <button
              type="button"
              onClick={() => scrollToSection('#curated-collection')}
              aria-label="Run mobile search"
              className={`ml-2 transition-colors ${
                isPolicyRoute ? 'text-zinc-400 hover:text-white' : 'text-[#145A32] hover:text-[#0B3D2E]'
              }`}
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute left-3 right-3 top-full z-40 mt-1 overflow-hidden rounded-xl border border-[#DCE5DD] bg-white text-[#14231C] shadow-xl">
              {searchResults.length === 0 ? (
                <p className="px-4 py-3 text-xs text-[#5C6B63]">
                  No essentials matching “{searchQuery}”.
                </p>
              ) : (
                <ul className="divide-y divide-[#EEF2EE]">
                  {searchResults.slice(0, 5).map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseDown={() => {
                          setInspectedProduct(item);
                          setSearchFocused(false);
                        }}
                        className="flex w-full items-center justify-between px-3.5 py-2.5 text-left transition-colors hover:bg-[#F5F8F5]"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="h-9 w-9 shrink-0 overflow-hidden rounded bg-[#F5F3ED]">
                            <ProductVisual
                              image={item.image}
                              illustrationKey={item.illustrationKey}
                              alt={item.name}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#14231C]">{item.name}</p>
                            <p className="text-[10px] text-[#5C6B63]">{item.categoryLabel}</p>
                          </div>
                        </div>
                        <span className="ml-2 shrink-0 text-xs font-semibold text-[#0B3D2E] tabular-nums">
                          ${item.price.toFixed(2)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Desktop Sub-Nav Row with Here to Help menu */}
        <div
          className={`hidden border-t md:block ${
            isPolicyRoute ? 'border-zinc-800/80 bg-[#0B0C0E]' : 'border-[#F0F3F0] bg-white'
          }`}
        >
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-6 py-2.5 lg:px-8">
            <div ref={categoryMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setCategoryMenuOpen((v) => !v);
                  setHelpMenuOpen(false);
                }}
                className={`inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold transition-colors ${
                  isPolicyRoute
                    ? 'text-zinc-200 hover:text-white'
                    : 'text-[#14231C] hover:text-[#0B3D2E]'
                }`}
              >
                <Menu className={`h-3.5 w-3.5 ${isPolicyRoute ? 'text-zinc-400' : 'text-[#145A32]'}`} />
                <span>All Categories</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>

              {categoryMenuOpen && (
                <div className="absolute left-0 top-full z-40 mt-2 w-60 rounded-xl border border-[#DCE5DD] bg-white p-2 text-[#14231C] shadow-xl">
                  <button
                    type="button"
                    onClick={() => scrollToSection('#curated-collection', 'all')}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold text-[#0B3D2E] hover:bg-[#F2F7F3]"
                  >
                    <span>All Essentials</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => scrollToSection('#curated-collection', cat.id)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-[#14231C] hover:bg-[#F2F7F3] hover:text-[#0B3D2E]"
                    >
                      <span>{cat.label}</span>
                      <span className="text-[11px] text-[#5C6B63]">View</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <nav
              className={`flex items-center gap-7 text-xs font-medium ${
                isPolicyRoute ? 'text-zinc-300' : 'text-[#43534B]'
              }`}
              aria-label="Primary navigation"
            >
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  navigate('/');
                }}
                className={`whitespace-nowrap transition-colors ${
                  isPolicyRoute ? 'hover:text-white' : 'hover:text-[#0B3D2E]'
                }`}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#curated-collection', 'all', 'featured')}
                className={`whitespace-nowrap transition-colors ${
                  isPolicyRoute ? 'hover:text-white' : 'hover:text-[#0B3D2E]'
                }`}
              >
                Shop All
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#curated-collection', 'all', 'new-arrivals')}
                className={`whitespace-nowrap transition-colors ${
                  isPolicyRoute ? 'hover:text-white' : 'hover:text-[#0B3D2E]'
                }`}
              >
                New Arrivals
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#curated-collection', 'all', 'best-sellers')}
                className={`whitespace-nowrap transition-colors ${
                  isPolicyRoute ? 'hover:text-white' : 'hover:text-[#0B3D2E]'
                }`}
              >
                Best Sellers
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#flash-deals')}
                className={`whitespace-nowrap transition-colors ${
                  isPolicyRoute ? 'hover:text-white' : 'hover:text-[#0B3D2E]'
                }`}
              >
                Flash Deals
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#our-story')}
                className={`whitespace-nowrap transition-colors ${
                  isPolicyRoute ? 'hover:text-white' : 'hover:text-[#0B3D2E]'
                }`}
              >
                Our Story
              </button>
            </nav>

            {/* Here to Help Dropdown Menu */}
            <div ref={helpMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setHelpMenuOpen((v) => !v);
                  setCategoryMenuOpen(false);
                }}
                aria-expanded={helpMenuOpen}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  isPolicyRoute
                    ? 'bg-zinc-800/80 text-white hover:bg-zinc-800'
                    : 'text-[#145A32] hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
                }`}
              >
                <span>Here to Help</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {helpMenuOpen && (
                <div
                  className={`absolute right-0 top-full z-40 mt-2 w-60 rounded-xl border p-2 shadow-xl ${
                    isPolicyRoute
                      ? 'border-zinc-800 bg-[#111315] text-zinc-200'
                      : 'border-[#DCE5DD] bg-white text-[#14231C]'
                  }`}
                >
                  <a
                    href="/shipping-delivery"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/shipping-delivery');
                    }}
                    className={`block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      isPolicyRoute ? 'hover:bg-zinc-800 hover:text-white' : 'hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
                    }`}
                  >
                    Shipping &amp; Delivery
                  </a>
                  <a
                    href="/returns-exchanges"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/returns-exchanges');
                    }}
                    className={`block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      isPolicyRoute ? 'hover:bg-zinc-800 hover:text-white' : 'hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
                    }`}
                  >
                    Returns &amp; Exchanges
                  </a>
                  <a
                    href="/faqs"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/faqs');
                    }}
                    className={`block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      isPolicyRoute ? 'hover:bg-zinc-800 hover:text-white' : 'hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
                    }`}
                  >
                    FAQs
                  </a>
                  <div className={`my-1 h-px ${isPolicyRoute ? 'bg-zinc-800' : 'bg-[#EEF2EE]'}`} />
                  <button
                    type="button"
                    onClick={() => {
                      setHelpMenuOpen(false);
                      setAccountModal({ open: true, tab: 'orders' });
                    }}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                      isPolicyRoute ? 'hover:bg-zinc-800 hover:text-white' : 'hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
                    }`}
                  >
                    Track Your Order
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHelpMenuOpen(false);
                      setContactModalOpen(true);
                    }}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                      isPolicyRoute ? 'hover:bg-zinc-800 hover:text-white' : 'hover:bg-[#F2F7F3] hover:text-[#0B3D2E]'
                    }`}
                  >
                    Contact Us
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {isPolicyRoute ? (
        <PolicyPages
          route={currentRoute as PolicyRoute}
          onNavigate={navigate}
          onOpenContact={() => setContactModalOpen(true)}
          onOpenTracking={() => setAccountModal({ open: true, tab: 'orders' })}
        />
      ) : currentRoute === '/cart' ? (
        <CartPage
          cart={cart}
          totals={totals}
          couponCode={couponCode}
          onBackToShop={() => navigate('/')}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onApplyCoupon={handleApplyCoupon}
          onRemoveCoupon={handleRemoveCoupon}
          onProceedToCheckout={() =>
            setCheckoutState({ open: true, mode: 'cart', directProduct: null })
          }
        />
      ) : (
        <main>
          {/* HERO SECTION (Horizontal split editorial banner on both mobile & desktop) */}
          <section className="relative overflow-hidden bg-[#F1EFE9]">
            <div className="relative mx-auto flex min-h-[245px] max-w-[1360px] items-stretch sm:min-h-[380px] lg:min-h-[560px]">
              {/* Left Copy Column */}
              <div className="relative z-10 flex w-[57%] shrink-0 flex-col justify-center py-5 pl-3.5 pr-1 sm:w-[48%] sm:py-10 sm:pl-8 sm:pr-4 lg:w-[43%] lg:py-16 lg:pl-10 lg:pr-4">
                <p className="gsap-hero-stagger flex items-center gap-1.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#145A32] sm:gap-2.5 sm:text-[11px] sm:tracking-[0.2em]">
                  <span className="inline-block h-px w-3 bg-[#145A32] sm:w-5" aria-hidden="true" />
                  <span>Everyday Comfort &amp; Recovery</span>
                </p>

                <h1 className="gsap-hero-stagger text-balance mt-1.5 font-display text-[25px] font-medium leading-[1.03] tracking-tight text-[#14231C] sm:mt-4 sm:text-[50px] lg:text-[64px]">
                  Deep relief.
                  <br />
                  Daily calm.
                  <br />
                  <span className="italic text-[#145A32]">Naturally.</span>
                </h1>

                <p className="gsap-hero-stagger mt-2 max-w-[200px] text-[10.5px] leading-[1.42] text-[#4C5C54] sm:mt-5 sm:max-w-md sm:text-[15px] sm:leading-relaxed">
                  Whisper-quiet percussion massage guns, heated shiatsu wraps, and ergonomic rest
                  essentials thoughtfully selected for deep comfort at home.
                </p>

                <div className="gsap-hero-stagger mt-3 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('#curated-collection', 'all')}
                    className="inline-flex min-h-[32px] items-center gap-1.5 rounded bg-[#0B3D2E] px-2.5 py-1.5 text-[10px] font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-[#145A32] active:scale-[0.98] sm:min-h-[46px] sm:gap-2.5 sm:rounded-md sm:px-6 sm:py-3 sm:text-xs"
                  >
                    <span>Explore the Collection</span>
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('#our-story')}
                    className="border-b border-[#14231C]/40 pb-0.5 text-[10px] font-semibold text-[#14231C] transition-colors hover:border-[#0B3D2E] hover:text-[#0B3D2E] sm:pb-1 sm:text-xs"
                  >
                    Our Story
                  </button>
                </div>

                <p className="gsap-hero-stagger mt-3 hidden text-[10px] font-medium tracking-wide text-[#5C6B63] sm:mt-8 sm:block sm:text-[11px]">
                  Curated quality <span className="mx-1.5">·</span> Timeless design
                </p>
              </div>

              {/* Right Hero Media Column with smooth left cream feather blend */}
              <div className="gsap-hero-media relative -ml-4 flex-1 overflow-hidden sm:-ml-6 lg:ml-0">
                <img
                  src={HERO_IMAGE}
                  alt="DFORD forest green deep tissue massage gun, heated sage-linen neck massager, and wool comfort throw on travertine stone"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[42%_center] sm:object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#F1EFE9] via-[#F1EFE9]/65 to-transparent sm:w-28 lg:w-44"
                />
              </div>
            </div>
          </section>

          {/* 4-COLUMN TRUST STRIP (2x2 on mobile) */}
          <section className="border-b border-[#EAECE6] bg-white">
            <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-3 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:grid-cols-4 lg:px-8">
              <div className="flex items-start gap-2.5 sm:items-center sm:gap-3.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F7F3] text-[#145A32] sm:h-10 sm:w-10">
                  <Truck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold leading-tight text-[#14231C] sm:text-xs">Complimentary Delivery</p>
                  <p className="mt-0.5 text-[10px] leading-snug text-[#5C6B63] sm:text-[11px]">On orders over $100</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:items-center sm:gap-3.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F7F3] text-[#145A32] sm:h-10 sm:w-10">
                  <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold leading-tight text-[#14231C] sm:text-xs">Quality Guarantee</p>
                  <p className="mt-0.5 text-[10px] leading-snug text-[#5C6B63] sm:text-[11px]">Carefully selected materials</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:items-center sm:gap-3.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F7F3] text-[#145A32] sm:h-10 sm:w-10">
                  <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold leading-tight text-[#14231C] sm:text-xs">7-Day Item Coverage</p>
                  <p className="mt-0.5 text-[10px] leading-snug text-[#5C6B63] sm:text-[11px]">Damaged or wrong items</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:items-center sm:gap-3.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F7F3] text-[#145A32] sm:h-10 sm:w-10">
                  <Headphones className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold leading-tight text-[#14231C] sm:text-xs">Here to Help</p>
                  <p className="mt-0.5 text-[10px] leading-snug text-[#5C6B63] sm:text-[11px]">Replies in 24–48 hours</p>
                </div>
              </div>
            </div>
          </section>

          {/* CATEGORY MEDALLIONS ROW */}
          <section className="gsap-reveal-section mx-auto max-w-[1360px] px-3 py-7 sm:px-6 sm:py-12 lg:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-4">
              <h2 className="font-display text-[24px] font-medium tracking-tight text-[#14231C] sm:text-4xl">
                Find your everyday inspiration.
              </h2>
              <button
                type="button"
                onClick={() => scrollToSection('#curated-collection', 'all')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#145A32] transition-colors hover:text-[#0B3D2E]"
              >
                <span>All Categories</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => scrollToSection('#curated-collection', category.id)}
                    className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-[#0B3D2E]"
                  >
                    <div
                      className={`h-[72px] w-[72px] overflow-hidden rounded-full border p-0.5 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-md sm:h-28 sm:w-28 sm:p-1 lg:h-32 lg:w-32 ${
                        isSelected
                          ? 'border-[#0B3D2E] bg-[#EEF3EF] ring-2 ring-[#0B3D2E]/20'
                          : 'border-[#E6E8E2] bg-[#F5F3ED] group-hover:border-[#0B3D2E]/40'
                      }`}
                    >
                      <div className="h-full w-full overflow-hidden rounded-full">
                        <ProductVisual
                          image={category.image}
                          illustrationKey={category.illustrationKey}
                          alt={category.label}
                          className="transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                    <span className="mt-2 text-[11px] font-semibold leading-tight text-[#14231C] transition-colors group-hover:text-[#0B3D2E] sm:mt-3.5 sm:text-sm">
                      {category.label}
                    </span>
                    <span className="mt-0.5 hidden text-[10px] text-[#5C6B63] sm:block sm:text-[11px]">
                      {category.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* FLASH DEALS WITH LIVE COUNTDOWN (2 products per row on mobile) */}
          <section id="flash-deals" className="gsap-reveal-section mx-auto max-w-[1360px] px-3 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAECE6] pb-3 sm:gap-4 sm:pb-4">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-4">
                <h2 className="font-display text-[24px] font-medium tracking-tight text-[#14231C] sm:text-4xl">
                  Little prices. <span className="italic text-[#145A32]">Big possibilities.</span>
                </h2>

                <div className="flex items-center gap-2 border-l-0 pl-0 sm:gap-2.5 sm:border-l sm:border-[#DDE4DE] sm:pl-4">
                  <div className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#5C6B63] sm:text-[10px] sm:tracking-[0.14em]">
                    Ends in
                  </div>
                  <div className="font-mono-tabular flex items-center gap-1 text-[11px] font-semibold text-white sm:text-xs">
                    <span className="rounded bg-[#0B3D2E] px-1.5 py-0.5 sm:px-2 sm:py-1">{hours}</span>
                    <span className="text-[#0B3D2E]">:</span>
                    <span className="rounded bg-[#0B3D2E] px-1.5 py-0.5 sm:px-2 sm:py-1">{minutes}</span>
                    <span className="text-[#0B3D2E]">:</span>
                    <span className="rounded bg-[#0B3D2E] px-1.5 py-0.5 sm:px-2 sm:py-1">{seconds}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('#curated-collection', 'all')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#145A32] transition-colors hover:text-[#0B3D2E]"
              >
                <span>View All Deals</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
              {flashDeals.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={(p) => handleAddToCart(p)}
                  onOrderNow={(p) => handleOrderNow(p)}
                  onInspect={(p) => setInspectedProduct(p)}
                />
              ))}
            </div>

            {/* DEDICATED COUPON CODE INPUT SECTION */}
            <div className="mt-6 rounded-xl border border-[#DCE8DF] bg-[#F2F7F3] p-4 sm:mt-8 sm:p-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B3D2E] text-white">
                    <Tag className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#14231C]">
                      Save up to 20% with Coupon Code <span className="font-mono-tabular text-[#0B3D2E]">D4RD</span>
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C6B63]">
                      Enter your coupon code below to apply an instant 20% discount to your bag and direct orders.
                    </p>
                  </div>
                </div>

                {couponCode ? (
                  <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#BFD6C5] bg-white px-4 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#145A32]">
                      <Check className="h-4 w-4" />
                      <span>Code {couponCode} Active (20% Off)</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="text-xs font-semibold text-[#5C6B63] underline hover:text-[#9E2A2B]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!storefrontCouponInput.trim()) return;
                      setStorefrontCouponError(null);
                      const res = await handleApplyCoupon(storefrontCouponInput.trim());
                      if (!res.ok) {
                        setStorefrontCouponError(res.error || 'Invalid coupon code.');
                      } else {
                        setStorefrontCouponInput('');
                      }
                    }}
                    className="w-full md:w-auto"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <input
                        type="text"
                        value={storefrontCouponInput}
                        onChange={(e) => {
                          setStorefrontCouponInput(e.target.value.toUpperCase());
                          setStorefrontCouponError(null);
                        }}
                        placeholder="Enter coupon code (D4RD)"
                        aria-label="Coupon code input"
                        className="w-full rounded-md border border-[#CFE0D4] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#14231C] placeholder:normal-case placeholder:font-normal placeholder:tracking-normal focus:border-[#0B3D2E] focus:outline-none sm:w-56"
                      />
                      <button
                        type="submit"
                        className="inline-flex min-h-[38px] items-center justify-center rounded-md bg-[#0B3D2E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#145A32] whitespace-nowrap"
                      >
                        Apply Coupon
                      </button>
                    </div>
                    {storefrontCouponError && (
                      <p className="mt-1.5 text-[11px] font-medium text-[#9E2A2B]">
                        {storefrontCouponError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </section>

          {/* SPLIT EDITORIAL FEATURE BANNERS */}
          <section className="gsap-reveal-section mx-auto max-w-[1360px] px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
            <div className="grid grid-cols-1 gap-3.5 sm:gap-6 md:grid-cols-2">
              <div className="group grid grid-cols-12 items-stretch overflow-hidden rounded-xl border border-[#DCE6DE] bg-[#EEF3EF]">
                <div className="col-span-7 flex flex-col justify-center p-4 sm:p-8">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#145A32] sm:text-[10px] sm:tracking-[0.18em]">
                    Deep Tissue Relief
                  </p>
                  <h3 className="mt-1.5 font-display text-[22px] font-medium leading-tight text-[#14231C] sm:mt-2 sm:text-3xl">
                    Targeted recovery.
                    <br />
                    Quiet power.
                  </h3>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#curated-collection', 'massage-guns')}
                    className="mt-3.5 inline-flex w-fit items-center gap-1.5 border-b border-[#0B3D2E] pb-1 text-[11px] font-semibold text-[#0B3D2E] transition-colors hover:text-[#145A32] sm:mt-5 sm:gap-2 sm:text-xs"
                  >
                    <span>Explore Massage Guns</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
                <div className="col-span-5 h-[132px] overflow-hidden bg-[#F5F3ED] sm:h-auto">
                  <ProductVisual
                    image="/src/assets/images/product_massage_gun_1797510378612.jpg"
                    alt="Deep Tissue Percussion Massage Gun"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="group grid grid-cols-12 items-stretch overflow-hidden rounded-xl border border-[#DCE6DE] bg-[#EEF3EF]">
                <div className="col-span-7 flex flex-col justify-center p-4 sm:p-8">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#145A32] sm:text-[10px] sm:tracking-[0.18em]">
                    Heated Neck &amp; Sleep Comfort
                  </p>
                  <h3 className="mt-1.5 font-display text-[22px] font-medium leading-tight text-[#14231C] sm:mt-2 sm:text-3xl">
                    Unwind shoulders.
                    <br />
                    Restore sleep.
                  </h3>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#curated-collection', 'neck-back')}
                    className="mt-3.5 inline-flex w-fit items-center gap-1.5 border-b border-[#0B3D2E] pb-1 text-[11px] font-semibold text-[#0B3D2E] transition-colors hover:text-[#145A32] sm:mt-5 sm:gap-2 sm:text-xs"
                  >
                    <span>Explore Neck &amp; Back</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
                <div className="col-span-5 h-[132px] overflow-hidden bg-[#F5F3ED] sm:h-auto">
                  <ProductVisual
                    image="/src/assets/images/product_neck_massager_1797510373929.jpg"
                    alt="Shiatsu Heated Neck and Shoulder Massager"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* CURATED COLLECTION GRID (2 products per row on mobile) */}
          <section id="curated-collection" className="gsap-reveal-section mx-auto max-w-[1360px] px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 sm:gap-4">
              <h2 className="font-display text-[24px] font-medium tracking-tight text-[#14231C] sm:text-4xl">
                Curated for the way you live.
              </h2>

              <div className="flex items-center gap-2.5 sm:gap-3">
                {(activeCategory !== 'all' || searchQuery.trim()) && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      setSearchQuery('');
                    }}
                    className="text-xs font-semibold text-[#145A32] underline underline-offset-4 hover:text-[#0B3D2E]"
                  >
                    Reset Filters
                  </button>
                )}

                <label className="sr-only" htmlFor="df-sort">
                  Sort catalog
                </label>
                <select
                  id="df-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="rounded-md border border-[#DCE3DD] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#14231C] focus:border-[#0B3D2E] focus:outline-none sm:px-3 sm:text-xs"
                >
                  <option value="curated">Sort: Curated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Clean Underline Collection Tabs */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAECE6] sm:mt-5 sm:gap-4">
              <div className="flex items-center gap-5 overflow-x-auto sm:gap-7">
                {(
                  [
                    { id: 'featured', label: 'Featured' },
                    { id: 'best-sellers', label: 'Best Sellers' },
                    { id: 'new-arrivals', label: 'New Arrivals' },
                  ] as const
                ).map((tab) => {
                  const isActive = activeCategory === 'all' && activeCollectionTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory('all');
                        setActiveCollectionTab(tab.id);
                      }}
                      className={`whitespace-nowrap border-b-2 pb-2.5 text-xs font-semibold transition-colors sm:pb-3 ${
                        isActive
                          ? 'border-[#0B3D2E] text-[#0B3D2E]'
                          : 'border-transparent text-[#5C6B63] hover:text-[#14231C]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeCategory !== 'all' && (
                <span className="pb-2.5 text-[11px] font-medium text-[#145A32] sm:pb-3 sm:text-xs">
                  Category: <strong className="uppercase">{activeCategory.replace('-', ' & ')}</strong>
                </span>
              )}
            </div>

            {curatedProducts.length === 0 ? (
              <div className="mt-6 rounded-xl border border-[#E5E8E3] bg-[#FAFBF9] py-12 text-center sm:mt-8 sm:py-14">
                <p className="font-display text-xl font-medium text-[#14231C] sm:text-2xl">
                  No pieces matched your current filter
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 rounded-md bg-[#0B3D2E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#145A32]"
                >
                  Show All Essentials
                </button>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
                {curatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={(p) => handleAddToCart(p)}
                    onOrderNow={(p) => handleOrderNow(p)}
                    onInspect={(p) => setInspectedProduct(p)}
                  />
                ))}
              </div>
            )}
          </section>

          {/* OUR STORY / NATURE-INSPIRED CRAFTSMANSHIP */}
          <section id="our-story" className="gsap-reveal-section border-y border-[#EAECE6] bg-[#FAFBF9]">
            <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-7 px-3 py-9 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#145A32] sm:text-[11px]">
                  The DFORD Standard
                </p>
                <h2 className="text-balance mt-2.5 font-display text-[26px] font-medium leading-tight text-[#14231C] sm:mt-3 sm:text-4xl">
                  Built for physical comfort. Tuned for quiet recovery.
                </h2>
                <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-[#4C5C54] sm:mt-4 sm:text-sm">
                  Every comfort essential in the DFORD store—from brushless deep-tissue massage guns
                  and heated shiatsu wraps to warm ocular compresses and bamboo-knit cervical pillows—is
                  sourced from trusted AliExpress wellness suppliers for daily relief.
                </p>
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#E2E8E3] pt-5 sm:mt-6 sm:gap-6 sm:pt-6">
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#0B3D2E] tabular-nums sm:text-3xl">15–35</p>
                    <p className="mt-1 text-[11px] leading-snug text-[#5C6B63] sm:text-xs">Business days global delivery</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#0B3D2E] tabular-nums sm:text-3xl">7 Days</p>
                    <p className="mt-1 text-[11px] leading-snug text-[#5C6B63] sm:text-xs">Damaged or wrong item claim window</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#0B3D2E] tabular-nums sm:text-3xl">4.9 / 5</p>
                    <p className="mt-1 text-[11px] leading-snug text-[#5C6B63] sm:text-xs">Average verified satisfaction</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#DCE5DD] bg-white p-5 sm:p-8 lg:col-span-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#145A32] sm:text-[11px]">
                  The DFORD Journal
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#14231C] sm:text-3xl">
                  Receive private archive releases &amp; seasonal dispatches.
                </h3>
                <p className="mt-2 text-[13px] text-[#5C6B63] sm:text-sm">
                  Thoughtful updates twice a month—early access to limited runs and complimentary delivery invitations.
                </p>

                {newsletterEmail ? (
                  <div className="mt-5 flex items-center gap-2.5 rounded-lg border border-[#CFE2D4] bg-[#F2F7F3] px-4 py-3 text-xs font-medium text-[#145A32] sm:mt-6">
                    <Check className="h-4 w-4 shrink-0" />
                    <span>Subscribed as {newsletterEmail}</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row">
                    <input
                      type="email"
                      required
                      value={newsletterInput}
                      onChange={(e) => setNewsletterInput(e.target.value)}
                      placeholder="Enter your email address..."
                      aria-label="Newsletter email address"
                      className="flex-1 rounded-md border border-[#D7E0D9] bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:bg-white focus:outline-none sm:px-4 sm:py-3"
                    />
                    <button
                      type="submit"
                      disabled={newsletterStatus === 'saving'}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0B3D2E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#145A32] sm:px-6 sm:py-3"
                    >
                      <span>{newsletterStatus === 'saving' ? 'Joining...' : 'Subscribe'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </form>
                )}

                <SocialBubbles
                  surface="light"
                  className="mt-5 border-t border-[#EAECE6] pt-4"
                />
              </div>
            </div>
          </section>
        </main>
      )}

      {/* FOOTER WITH HERE TO HELP NAVIGATION */}
      <footer
        className={
          isPolicyRoute
            ? 'border-t border-zinc-800 bg-[#050506] text-zinc-300'
            : 'bg-[#0B3D2E] text-[#E6EFE9]'
        }
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-7 px-4 py-10 sm:grid-cols-2 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <DfordLogo surface="dark" onClick={() => navigate('/')} />
            <p
              className={`mt-4 max-w-xs text-xs leading-relaxed ${
                isPolicyRoute ? 'text-zinc-400' : 'text-[#C2D6C8]'
              }`}
            >
              DFORD is a dropshipping store powered by vetted AliExpress suppliers—bringing curated
              everyday essentials directly from supplier warehouses to your door.
            </p>
            <SocialBubbles surface="dark" className="mt-5" />
          </div>

          <div className="lg:col-span-2">
            <p
              className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                isPolicyRoute ? 'text-zinc-400' : 'text-[#9AC4A8]'
              }`}
            >
              Collections
            </p>
            <ul
              className={`mt-3.5 space-y-2 text-xs ${
                isPolicyRoute ? 'text-zinc-300' : 'text-[#D8E7DC]'
              }`}
            >
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#curated-collection', cat.id)}
                    className="transition-colors hover:text-white"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p
              className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                isPolicyRoute ? 'text-zinc-400' : 'text-[#9AC4A8]'
              }`}
            >
              Here to Help
            </p>
            <ul
              className={`mt-3.5 space-y-2 text-xs ${
                isPolicyRoute ? 'text-zinc-300' : 'text-[#D8E7DC]'
              }`}
            >
              <li>
                <a
                  href="/shipping-delivery"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/shipping-delivery');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Shipping &amp; Delivery
                </a>
              </li>
              <li>
                <a
                  href="/returns-exchanges"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/returns-exchanges');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Returns &amp; Exchanges
                </a>
              </li>
              <li>
                <a
                  href="/faqs"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/faqs');
                  }}
                  className="transition-colors hover:text-white"
                >
                  FAQs
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setAccountModal({ open: true, tab: 'orders' })}
                  className="transition-colors hover:text-white"
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p
              className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                isPolicyRoute ? 'text-zinc-400' : 'text-[#9AC4A8]'
              }`}
            >
              Assurances
            </p>
            <ul
              className={`mt-3.5 space-y-2 text-xs ${
                isPolicyRoute ? 'text-zinc-300' : 'text-[#D8E7DC]'
              }`}
            >
              <li>Standard delivery: 15–35 business days</li>
              <li>Protected against damaged or wrong items</li>
              <li>Card, Express Pay &amp; Cash on Delivery</li>
              <li>concierge@dford.com</li>
            </ul>
          </div>
        </div>

        <div className={`border-t ${isPolicyRoute ? 'border-zinc-800/80' : 'border-[#1A5140]'}`}>
          <div
            className={`mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-[11px] sm:px-6 lg:px-8 ${
              isPolicyRoute ? 'text-zinc-500' : 'text-[#A8C4B2]'
            }`}
          >
            <p>&copy; {new Date().getFullYear()} DFORD Studio. All rights reserved.</p>
            <p>DFORD Dropshipping · Supplied by AliExpress</p>
          </div>
        </div>
      </footer>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-3 left-3 right-3 z-50 flex items-center gap-2.5 rounded-lg border border-[#1E8449]/30 bg-[#0B3D2E] px-4 py-3 text-xs font-medium text-white shadow-xl sm:bottom-5 sm:left-auto sm:right-5"
        >
          <Check className="h-4 w-4 shrink-0 text-[#8BC39E]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Drawers & Modals */}
      <CartDrawer
        open={cartDrawerOpen}
        cart={cart}
        totals={totals}
        couponCode={couponCode}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={handleRemoveCoupon}
        onOpenFullCart={() => navigate('/cart')}
        onProceedToCheckout={() =>
          setCheckoutState({ open: true, mode: 'cart', directProduct: null })
        }
      />

      <ProductDetailModal
        product={
          inspectedProduct
            ? products.find((p) => p.id === inspectedProduct.id) ?? inspectedProduct
            : null
        }
        reviews={reviews}
        isWishlisted={inspectedProduct ? wishlist.includes(inspectedProduct.id) : false}
        onClose={() => setInspectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={(product, variant, qty) => handleAddToCart(product, variant, qty)}
        onOrderNow={(product, variant, qty) => handleOrderNow(product, variant, qty)}
        onOpenReviewModal={(product) => {
          setInspectedProduct(null);
          setReviewModal({ open: true, product, orderId: null });
        }}
      />

      <CheckoutModal
        open={checkoutState.open}
        mode={checkoutState.mode}
        directProduct={checkoutState.directProduct}
        cart={cart}
        totals={totals}
        couponCode={couponCode}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={handleRemoveCoupon}
        onClose={() =>
          setCheckoutState({ open: false, mode: 'cart', directProduct: null })
        }
        onOrderConfirmed={(result) => {
          setOrders(result.orders);
          setCart(result.cart);
          setTotals(result.totals);
          showToast(`Order ${result.order.orderId} confirmed`);
        }}
        onWriteVerifiedReview={(productId, orderId) => {
          const target = products.find((p) => p.id === productId) ?? null;
          if (target) {
            setReviewModal({ open: true, product: target, orderId });
          }
        }}
      />

      <AccountOrdersModal
        open={accountModal.open}
        initialTab={accountModal.tab}
        orders={orders}
        reviews={reviews}
        wishlistProducts={wishlistProducts}
        onClose={() => setAccountModal((prev) => ({ ...prev, open: false }))}
        onChangeTab={(tab) => setAccountModal((prev) => ({ ...prev, tab }))}
        onAddToCart={(product) => handleAddToCart(product)}
        onRemoveWishlist={handleToggleWishlist}
        onWriteReview={(productId, orderId) => {
          const target = products.find((p) => p.id === productId) ?? null;
          if (target) {
            setReviewModal({ open: true, product: target, orderId });
          }
        }}
      />

      <ReviewSubmissionModal
        open={reviewModal.open}
        product={reviewModal.product}
        orders={orders}
        existingReviews={reviews}
        initialOrderId={reviewModal.orderId}
        onClose={() => setReviewModal({ open: false, product: null, orderId: null })}
        onOrderToVerify={(product) => handleOrderNow(product)}
        onReviewSubmitted={(result) => {
          setReviews(result.reviews);
          showToast('Thank you — your verified review is live');
        }}
      />

      <ContactModal open={contactModalOpen} onClose={() => setContactModalOpen(false)} />

      <SideMenuDrawer
        open={mobileMenuOpen}
        categories={CATEGORIES}
        searchQuery={searchQuery}
        cartCount={totals.itemCount}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (currentRoute !== '/') navigate('/');
        }}
        onSearchSubmit={() => scrollToSection('#curated-collection')}
        onClose={() => setMobileMenuOpen(false)}
        onNavigateHome={() => {
          setActiveCategory('all');
          setSearchQuery('');
          navigate('/');
        }}
        onNavigateRoute={navigate}
        onSelectCollection={scrollToSection}
        onOpenTracking={() => setAccountModal({ open: true, tab: 'orders' })}
        onOpenContact={() => setContactModalOpen(true)}
      />
    </div>
  );
}
