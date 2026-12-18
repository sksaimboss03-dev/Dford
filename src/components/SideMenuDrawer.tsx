import { useEffect, type FormEvent } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { CategoryTile } from '../data/catalog.ts';
import type { CategoryId, CollectionTab } from '../types.ts';
import { SocialBubbles } from './SocialBubbles.tsx';

interface SideMenuDrawerProps {
  open: boolean;
  categories: CategoryTile[];
  searchQuery: string;
  cartCount: number;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onClose: () => void;
  onNavigateHome: () => void;
  onNavigateRoute: (path: string) => void;
  onSelectCollection: (sectionId: string, category?: CategoryId, tab?: CollectionTab) => void;
  onOpenTracking: () => void;
  onOpenContact: () => void;
}

export function SideMenuDrawer({
  open,
  categories,
  searchQuery,
  cartCount,
  onSearchChange,
  onSearchSubmit,
  onClose,
  onNavigateHome,
  onNavigateRoute,
  onSelectCollection,
  onOpenTracking,
  onOpenContact,
}: SideMenuDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="DFORD side navigation menu">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B1E17]/45 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
      />

      {/* Left Slide-Over Panel */}
      <aside className="relative z-10 flex h-full w-[88vw] max-w-[360px] flex-col bg-white text-[#14231C] shadow-2xl">
        {/* Top Brand + Circular Close Button */}
        <div className="px-6 pt-5 pb-4">
          <div className="flex items-start justify-between">
            <button
              type="button"
              onClick={() => {
                onNavigateHome();
                onClose();
              }}
              className="text-left focus-visible:outline-2 focus-visible:outline-[#0B3D2E]"
            >
              <span className="font-display text-[30px] font-semibold leading-none tracking-[0.06em] text-[#14231C]">
                DFORD
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close side menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#6B8E78] text-[#145A32] transition-colors hover:border-[#0B3D2E] hover:bg-[#F2F7F3] hover:text-[#0B3D2E]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2.5 text-[14px] text-[#5C6B63]">
            Explore a world of considered essentials.
          </p>

          {/* Search Input */}
          <form onSubmit={handleSearch} className="mt-5">
            <div className="flex items-center rounded-lg border border-[#DCE3DD] bg-white px-3.5 py-2.5 transition-colors focus-within:border-[#0B3D2E]">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Find your favorite..."
                aria-label="Search store from side menu"
                className="w-full bg-transparent text-sm text-[#14231C] placeholder-[#8A9790] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search catalog"
                className="ml-2 text-[#14231C] transition-colors hover:text-[#0B3D2E]"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Scrollable Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-6 pb-8" aria-label="Side drawer navigation">
          <ul className="divide-y divide-[#EAECE6]">
            <li>
              <button
                type="button"
                onClick={() => {
                  onSelectCollection('#curated-collection', 'all', 'featured');
                  onClose();
                }}
                className="group flex w-full items-center justify-between py-4 text-left text-[15px] font-medium text-[#14231C] transition-colors hover:text-[#0B3D2E]"
              >
                <span>Shop All</span>
                <ArrowRight className="h-4 w-4 text-[#43534B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0B3D2E]" />
              </button>
            </li>

            {categories.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCollection('#curated-collection', cat.id);
                    onClose();
                  }}
                  className="group flex w-full items-center justify-between py-4 text-left text-[15px] font-medium text-[#14231C] transition-colors hover:text-[#0B3D2E]"
                >
                  <span>{cat.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#43534B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0B3D2E]" />
                </button>
              </li>
            ))}

            <li>
              <button
                type="button"
                onClick={() => {
                  onSelectCollection('#flash-deals');
                  onClose();
                }}
                className="group flex w-full items-center justify-between py-4 text-left text-[15px] font-medium text-[#14231C] transition-colors hover:text-[#0B3D2E]"
              >
                <span>Flash Deals</span>
                <ArrowRight className="h-4 w-4 text-[#43534B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0B3D2E]" />
              </button>
            </li>
          </ul>

          {/* Here to Help + Bag */}
          <div className="mt-6 border-t border-[#E2E8E3] pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C6B63]">
              Here to Help
            </p>
            <ul className="mt-2 divide-y divide-[#F0F2ED]">
              <li>
                <a
                  href="/shipping-delivery"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/shipping-delivery');
                    onClose();
                  }}
                  className="group flex w-full items-center justify-between py-3 text-sm font-medium text-[#43534B] transition-colors hover:text-[#0B3D2E]"
                >
                  <span>Shipping &amp; Delivery</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a
                  href="/returns-exchanges"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/returns-exchanges');
                    onClose();
                  }}
                  className="group flex w-full items-center justify-between py-3 text-sm font-medium text-[#43534B] transition-colors hover:text-[#0B3D2E]"
                >
                  <span>Returns &amp; Exchanges</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a
                  href="/faqs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/faqs');
                    onClose();
                  }}
                  className="group flex w-full items-center justify-between py-3 text-sm font-medium text-[#43534B] transition-colors hover:text-[#0B3D2E]"
                >
                  <span>FAQs</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTracking();
                  }}
                  className="group flex w-full items-center justify-between py-3 text-left text-sm font-medium text-[#43534B] transition-colors hover:text-[#0B3D2E]"
                >
                  <span>Track Your Order</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenContact();
                  }}
                  className="group flex w-full items-center justify-between py-3 text-left text-sm font-medium text-[#43534B] transition-colors hover:text-[#0B3D2E]"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5" />
                </button>
              </li>
              <li>
                <a
                  href="/cart"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/cart');
                    onClose();
                  }}
                  className="group flex w-full items-center justify-between py-3 text-sm font-semibold text-[#0B3D2E]"
                >
                  <span>My Bag ({cartCount})</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </li>
            </ul>

            <div className="mt-6 border-t border-[#E2E8E3] pt-5">
              <SocialBubbles surface="light" />
            </div>
          </div>
        </nav>
      </aside>
    </div>
  );
}
