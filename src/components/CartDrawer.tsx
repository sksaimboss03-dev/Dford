import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import type { CartItem, CartTotals } from '../types.ts';
import { ProductVisual } from './ProductVisual.tsx';

interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  totals: CartTotals;
  couponCode: string | null;
  onClose: () => void;
  onUpdateQty: (itemKey: string, quantity: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onApplyCoupon: (code: string) => Promise<{ ok: boolean; error?: string }>;
  onRemoveCoupon: () => void;
  onOpenFullCart: () => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  open,
  cart,
  totals,
  couponCode,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyCoupon,
  onRemoveCoupon,
  onOpenFullCart,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [codeInput, setCodeInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleCouponSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    setApplying(true);
    setCouponError(null);
    const res = await onApplyCoupon(codeInput.trim());
    setApplying(false);
    if (!res.ok) {
      setCouponError(res.error || 'Invalid coupon code.');
    } else {
      setCodeInput('');
    }
  };

  const effectiveSubtotal = Math.max(0, totals.subtotal - totals.couponDiscount);
  const remainingForFreeShipping = Math.max(0, totals.freeShippingThreshold - effectiveSubtotal);
  const progressPct = Math.min(
    100,
    Math.round((effectiveSubtotal / totals.freeShippingThreshold) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div
        className="fixed inset-0 bg-[#0B1E17]/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E7ECE8] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#0B3D2E]" />
            <h2 className="font-display text-xl font-semibold text-[#14231C] sm:text-2xl">
              My Bag <span className="text-sm font-normal text-[#5C6B63] tabular-nums sm:text-base">({totals.itemCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E8E3] text-[#14231C] transition-colors hover:border-[#0B3D2E] hover:bg-[#F2F7F3] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Complimentary Shipping Progress */}
        <div className="border-b border-[#EEF2EE] bg-[#F7FAF7] px-4 py-2.5 sm:px-6 sm:py-3">
          <p className="text-xs font-medium text-[#145A32]">
            {remainingForFreeShipping === 0 && effectiveSubtotal > 0
              ? 'Complimentary express delivery unlocked.'
              : `Add $${remainingForFreeShipping.toFixed(2)} more for complimentary delivery.`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DCE6DE]">
            <div
              className="h-full rounded-full bg-[#145A32] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Itemized Cart List */}
        <div className="flex-1 overflow-y-auto px-4 py-3 sm:px-6 sm:py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2F7F3] text-[#0B3D2E]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 font-display text-2xl font-medium text-[#14231C]">Your bag is empty</p>
              <p className="mt-1.5 max-w-xs text-sm text-[#5C6B63]">
                Explore our thoughtfully curated essentials and add pieces to begin your order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-md bg-[#0B3D2E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#145A32]"
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#EEF2EE]">
              {cart.map((item) => (
                <li key={item.itemKey} className="flex gap-3 py-3.5 sm:gap-4 sm:py-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#EAECE6] bg-[#F5F3ED] sm:h-20 sm:w-20">
                    <ProductVisual
                      image={item.image}
                      illustrationKey={item.illustrationKey}
                      alt={item.name}
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C6B63]">
                          {item.categoryLabel}
                        </p>
                        <h3 className="truncate text-sm font-semibold text-[#14231C]">{item.name}</h3>
                        <p className="text-xs text-[#5C6B63]">{item.variant}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.itemKey)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#7D8C84] transition-colors hover:text-[#9E2A2B]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-[#DCE3DD] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.itemKey, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-[#14231C] transition-colors hover:bg-[#F2F7F3]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[28px] text-center text-xs font-semibold tabular-nums text-[#14231C]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.itemKey, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-[#14231C] transition-colors hover:bg-[#F2F7F3]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <p className="text-sm font-semibold text-[#14231C]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        {item.originalPrice > item.price && (
                          <p className="text-[11px] text-[#8A9790] line-through">
                            ${(item.originalPrice * item.quantity).toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary & Coupon Code Input */}
        {cart.length > 0 && (
          <div className="border-t border-[#E5E8E3] bg-[#FAFBF9] px-4 py-4 sm:px-6 sm:py-5">
            {/* Coupon Code Input */}
            <div className="mb-4 border-b border-[#E2E8E3] pb-4">
              {couponCode ? (
                <div className="flex items-center justify-between rounded-md border border-[#CFE2D4] bg-[#F2F7F3] px-3 py-2 text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-[#145A32]">
                    <Tag className="h-3.5 w-3.5" />
                    <span>Code {couponCode} applied (20% off)</span>
                  </span>
                  <button
                    type="button"
                    onClick={onRemoveCoupon}
                    className="font-semibold text-[#5C6B63] underline hover:text-[#9E2A2B]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCouponSubmit} className="space-y-1.5">
                  <label htmlFor="drawer-coupon" className="block text-[11px] font-semibold text-[#5C6B63]">
                    Coupon Code (Use <strong className="text-[#0B3D2E]">D4RD</strong> for 20% off)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="drawer-coupon"
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                      placeholder="Enter code D4RD"
                      className="flex-1 rounded-md border border-[#D7E0D9] bg-white px-3 py-2 text-xs font-medium uppercase text-[#14231C] placeholder:normal-case focus:border-[#0B3D2E] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={applying}
                      className="rounded-md border border-[#0B3D2E] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] transition-colors hover:bg-[#F2F7F3]"
                    >
                      {applying ? '...' : 'Apply'}
                    </button>
                  </div>
                  {couponError && <p className="text-[11px] text-[#9E2A2B]">{couponError}</p>}
                </form>
              )}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#5C6B63]">
                <span>Subtotal</span>
                <span className="font-medium text-[#14231C] tabular-nums">
                  ${totals.subtotal.toFixed(2)}
                </span>
              </div>
              {totals.couponDiscount > 0 && (
                <div className="flex justify-between text-[#145A32]">
                  <span>Coupon ({totals.couponCode} · 20% off)</span>
                  <span className="font-semibold tabular-nums">−${totals.couponDiscount.toFixed(2)}</span>
                </div>
              )}
              {totals.savings > 0 && (
                <div className="flex justify-between text-[#5C6B63]">
                  <span>Archive Savings</span>
                  <span className="font-medium tabular-nums">−${totals.savings.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C6B63]">
                <span>Delivery</span>
                <span className="font-medium text-[#14231C] tabular-nums">
                  {totals.shipping === 0 ? 'Complimentary' : `$${totals.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E2E8E3] pt-2.5 text-base font-semibold text-[#14231C]">
                <span>Estimated Total</span>
                <span className="tabular-nums">${totals.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenFullCart();
                }}
                className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#0B3D2E] bg-white px-4 py-2.5 text-xs font-semibold text-[#0B3D2E] transition-colors hover:bg-[#F2F7F3]"
              >
                View Full Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md bg-[#0B3D2E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#145A32]"
              >
                <span>Order Now</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#5C6B63]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#145A32]" />
              <span>7-day damaged/wrong item coverage · Card &amp; COD</span>
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
