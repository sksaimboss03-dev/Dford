import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import type { CartItem, CartTotals } from '../types.ts';
import { ProductVisual } from './ProductVisual.tsx';

interface CartPageProps {
  cart: CartItem[];
  totals: CartTotals;
  couponCode: string | null;
  onBackToShop: () => void;
  onUpdateQty: (itemKey: string, quantity: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onClearCart: () => void;
  onApplyCoupon: (code: string) => Promise<{ ok: boolean; error?: string }>;
  onRemoveCoupon: () => void;
  onProceedToCheckout: () => void;
}

export function CartPage({
  cart,
  totals,
  couponCode,
  onBackToShop,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onApplyCoupon,
  onRemoveCoupon,
  onProceedToCheckout,
}: CartPageProps) {
  const [codeInput, setCodeInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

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
  return (
    <main className="mx-auto max-w-[1280px] px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E8E3] pb-4 sm:mb-8 sm:gap-4 sm:pb-6">
        <div>
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#145A32] transition-colors hover:text-[#0B3D2E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Continue Shopping</span>
          </button>
          <h1 className="mt-1.5 font-display text-3xl font-medium tracking-tight text-[#14231C] sm:mt-2 sm:text-4xl">
            Your Shopping Bag
          </h1>
        </div>

        {cart.length > 0 && (
          <button
            type="button"
            onClick={onClearCart}
            className="text-xs font-medium text-[#5C6B63] underline decoration-[#C8D3CB] underline-offset-4 transition-colors hover:text-[#9E2A2B]"
          >
            Clear Bag
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E8E3] bg-[#FAFBF9] px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF3EF] text-[#0B3D2E]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-3xl font-medium text-[#14231C]">
            Your DFORD bag is currently empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5C6B63]">
            Discover deep tissue percussion massage guns, heated neck and eye massagers, compression foot care, and ergonomic sleep essentials.
          </p>
          <button
            type="button"
            onClick={onBackToShop}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0B3D2E] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#145A32]"
          >
            <span>Explore the Collection</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Bag Line Items */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-[#E5E8E3] bg-white">
              <div className="hidden grid-cols-12 border-b border-[#EEF2EE] bg-[#FAFBF9] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C6B63] sm:grid">
                <span className="col-span-6">Item</span>
                <span className="col-span-3 text-center">Quantity</span>
                <span className="col-span-3 text-right">Subtotal</span>
              </div>

              <ul className="divide-y divide-[#EEF2EE]">
                {cart.map((item) => (
                  <li key={item.itemKey} className="grid grid-cols-1 items-center gap-3 px-4 py-4 sm:grid-cols-12 sm:gap-4 sm:px-6 sm:py-5">
                    <div className="flex items-center gap-3 sm:col-span-6 sm:gap-4">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#EAECE6] bg-[#F5F3ED] sm:h-24 sm:w-24">
                        <ProductVisual
                          image={item.image}
                          illustrationKey={item.illustrationKey}
                          alt={item.name}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C6B63] sm:text-[11px]">
                          {item.categoryLabel}
                        </p>
                        <h3 className="mt-0.5 text-sm font-semibold text-[#14231C] sm:text-base">{item.name}</h3>
                        <p className="mt-0.5 text-[11px] text-[#5C6B63] sm:text-xs">{item.variant}</p>
                        <p className="mt-1 text-xs font-medium text-[#14231C] tabular-nums">
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:col-span-3 sm:justify-center">
                      <div className="inline-flex items-center rounded-md border border-[#DCE3DD] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.itemKey, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center text-[#14231C] transition-colors hover:bg-[#F2F7F3]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[34px] text-center text-sm font-semibold tabular-nums text-[#14231C]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.itemKey, item.quantity + 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center text-[#14231C] transition-colors hover:bg-[#F2F7F3]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                      <div className="text-right tabular-nums">
                        <p className="text-base font-semibold text-[#14231C]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        {item.originalPrice > item.price && (
                          <p className="text-xs text-[#8A9790] line-through">
                            ${(item.originalPrice * item.quantity).toFixed(2)}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.itemKey)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="rounded-md p-2 text-[#7D8C84] transition-colors hover:bg-[#FDF2F2] hover:text-[#9E2A2B]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-xl border border-[#E5E8E3] bg-[#FAFBF9] p-6">
              <h2 className="font-display text-2xl font-semibold text-[#14231C]">Order Summary</h2>

              {/* Coupon Code Input Section */}
              <div className="mt-4 border-b border-[#E2E8E3] pb-4">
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
                    <label htmlFor="cartpage-coupon" className="block text-xs font-semibold text-[#14231C]">
                      Have a coupon code? <span className="font-normal text-[#5C6B63]">(Use D4RD)</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="cartpage-coupon"
                        type="text"
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                        placeholder="Enter code D4RD"
                        className="flex-1 rounded-md border border-[#D7E0D9] bg-white px-3 py-2 text-xs font-medium uppercase text-[#14231C] placeholder:normal-case focus:border-[#0B3D2E] focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={applying}
                        className="rounded-md border border-[#0B3D2E] bg-white px-4 py-2 text-xs font-semibold text-[#0B3D2E] transition-colors hover:bg-[#F2F7F3]"
                      >
                        {applying ? '...' : 'Apply'}
                      </button>
                    </div>
                    {couponError && <p className="text-[11px] text-[#9E2A2B]">{couponError}</p>}
                  </form>
                )}
              </div>

              <div className="mt-4 space-y-3 border-b border-[#E2E8E3] pb-4 text-sm">
                <div className="flex justify-between text-[#5C6B63]">
                  <span>Items ({totals.itemCount})</span>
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
                    <span>Curated Savings</span>
                    <span className="font-medium tabular-nums">−${totals.savings.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C6B63]">
                  <span>Express Delivery</span>
                  <span className="font-medium text-[#14231C] tabular-nums">
                    {totals.shipping === 0 ? 'Complimentary' : `$${totals.shipping.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-base font-semibold text-[#14231C]">Total</span>
                <span className="text-2xl font-semibold text-[#0B3D2E] tabular-nums">
                  ${totals.total.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={onProceedToCheckout}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B3D2E] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#145A32]"
              >
                <span>Complete Order</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#DCE8DF] bg-[#F2F7F3] p-3 text-xs text-[#145A32]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Complimentary express delivery on orders over $100. Supports encrypted Card, Digital Wallet, or Cash on Delivery.
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
