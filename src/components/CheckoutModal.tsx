import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, CreditCard, Lock, PackageCheck, Tag, Truck, Wallet, X } from 'lucide-react';
import type { CartItem, CartTotals, OrderRecord, Product } from '../types.ts';
import { ProductVisual } from './ProductVisual.tsx';

interface CheckoutModalProps {
  open: boolean;
  mode: 'cart' | 'direct';
  directProduct: { product: Product; variant: string; quantity: number } | null;
  cart: CartItem[];
  totals: CartTotals;
  couponCode: string | null;
  onApplyCoupon: (code: string) => Promise<{ ok: boolean; error?: string }>;
  onRemoveCoupon: () => void;
  onClose: () => void;
  onOrderConfirmed: (result: {
    order: OrderRecord;
    orders: OrderRecord[];
    cart: CartItem[];
    totals: CartTotals;
  }) => void;
  onWriteVerifiedReview?: (productId: string, orderId: string) => void;
}

export function CheckoutModal({
  open,
  mode,
  directProduct,
  cart,
  couponCode,
  onApplyCoupon,
  onRemoveCoupon,
  onClose,
  onOrderConfirmed,
  onWriteVerifiedReview,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod' | 'wallet'>('card');
  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (open) {
      setCouponMessage(null);
    }
  }, [open]);

  const handleClose = () => {
    setConfirmedOrder(null);
    setError(null);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConfirmedOrder(null);
        setError(null);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeItems: CartItem[] =
    mode === 'direct' && directProduct
      ? [
          {
            itemKey: `${directProduct.product.id}::${directProduct.variant}`,
            productId: directProduct.product.id,
            name: directProduct.product.name,
            categoryLabel: directProduct.product.categoryLabel,
            price: directProduct.product.price,
            originalPrice: directProduct.product.originalPrice,
            quantity: directProduct.quantity,
            variant: directProduct.variant,
            image: directProduct.product.image,
            illustrationKey: directProduct.product.illustrationKey,
          },
        ]
      : cart;

  const subtotal = Math.round(
    activeItems.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100
  ) / 100;
  const couponDiscount =
    couponCode === 'D4RD' ? Math.round(subtotal * 0.2 * 100) / 100 : 0;
  const discountedSubtotal = Math.max(0, Math.round((subtotal - couponDiscount) * 100) / 100);
  const shipping = subtotal === 0 || discountedSubtotal >= 100 ? 0 : 12;
  const orderTotal = Math.round((discountedSubtotal + shipping) * 100) / 100;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/orders/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          directItem:
            mode === 'direct' && directProduct
              ? {
                  productId: directProduct.product.id,
                  variant: directProduct.variant,
                  quantity: directProduct.quantity,
                }
              : undefined,
          couponCode,
          customer: {
            fullName,
            email,
            phone,
            address,
            city,
            postalCode,
            paymentMethod,
          },
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Could not process order.');
      }

      setConfirmedOrder(data.order);
      onOrderConfirmed(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label="DFORD Order Checkout">
      <div className="fixed inset-0 bg-[#0B1E17]/55 backdrop-blur-xs" onClick={handleClose} />

      <div className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-[#DCE5DD] bg-white shadow-2xl sm:rounded-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E7ECE8] bg-white/95 px-4 py-3.5 backdrop-blur-xs sm:px-6 sm:py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#145A32] sm:text-[11px]">
              {confirmedOrder
                ? 'Order Confirmation'
                : mode === 'direct'
                  ? 'Express Direct Order'
                  : 'Secure Checkout'}
            </p>
            <h2 className="font-display text-xl font-semibold text-[#14231C] sm:text-2xl">
              {confirmedOrder ? `Order ${confirmedOrder.orderId}` : 'Complete Your DFORD Order'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close checkout"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E8E3] text-[#14231C] transition-colors hover:border-[#0B3D2E] hover:bg-[#F2F7F3] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-4 sm:p-8">
            <div className="rounded-xl border border-[#CFE2D4] bg-[#F2F7F3] p-6 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#145A32]" />
              <h3 className="mt-3 font-display text-3xl font-medium text-[#14231C]">
                Order {confirmedOrder.orderId} {confirmedOrder.status}
              </h3>
              <p className="mt-2 text-sm text-[#5C6B63]">
                A confirmation receipt has been recorded for{' '}
                <span className="font-semibold text-[#14231C]">{confirmedOrder.customer.email}</span>.
                Estimated arrival: <span className="font-semibold text-[#14231C]">{confirmedOrder.estimatedDelivery}</span>.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E8E3] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C6B63]">
                  Delivery Destination
                </p>
                <p className="mt-2 text-sm font-semibold text-[#14231C]">{confirmedOrder.customer.fullName}</p>
                <p className="mt-1 text-xs text-[#5C6B63]">{confirmedOrder.customer.address}</p>
                <p className="text-xs text-[#5C6B63]">
                  {confirmedOrder.customer.city}, {confirmedOrder.customer.postalCode}
                </p>
                <p className="mt-1 text-xs text-[#5C6B63]">{confirmedOrder.customer.phone}</p>
              </div>

              <div className="rounded-xl border border-[#E5E8E3] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C6B63]">
                  Payment & Totals
                </p>
                <div className="mt-2 space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#5C6B63]">
                    <span>Method</span>
                    <span className="font-semibold uppercase text-[#14231C]">
                      {confirmedOrder.paymentMethod === 'cod'
                        ? 'Cash on Delivery'
                        : confirmedOrder.paymentMethod === 'wallet'
                          ? 'Express Wallet'
                          : 'Credit / Debit Card'}
                    </span>
                  </div>
                  {confirmedOrder.totals.couponDiscount > 0 && (
                    <div className="flex justify-between text-[#145A32]">
                      <span>Coupon ({confirmedOrder.totals.couponCode})</span>
                      <span className="font-semibold tabular-nums">
                        −${confirmedOrder.totals.couponDiscount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C6B63]">
                    <span>Delivery</span>
                    <span className="font-semibold text-[#14231C] tabular-nums">
                      {confirmedOrder.totals.shipping === 0
                        ? 'Complimentary'
                        : `$${confirmedOrder.totals.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#EEF2EE] pt-2 text-sm font-semibold text-[#0B3D2E]">
                    <span>Total Paid / Due</span>
                    <span className="tabular-nums">${confirmedOrder.totals.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#E5E8E3] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C6B63]">
                Items in Shipment
              </p>
              <ul className="mt-3 divide-y divide-[#EEF2EE]">
                {confirmedOrder.items.map((item) => (
                  <li key={item.itemKey} className="flex items-center justify-between py-2.5 text-sm">
                    <div className="flex items-center gap-3">
                      <PackageCheck className="h-4 w-4 text-[#145A32]" />
                      <div>
                        <span className="font-semibold text-[#14231C]">{item.name}</span>
                        <span className="ml-2 text-xs text-[#5C6B63]">
                          ({item.variant}) × {item.quantity}
                        </span>
                      </div>
                    </div>
                    <span className="font-semibold text-[#14231C] tabular-nums">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              {onWriteVerifiedReview && confirmedOrder.items[0] && (
                <button
                  type="button"
                  onClick={() => {
                    const firstProductId = confirmedOrder.items[0].productId;
                    const orderId = confirmedOrder.orderId;
                    handleClose();
                    onWriteVerifiedReview(firstProductId, orderId);
                  }}
                  className="rounded-md border border-[#0B3D2E] bg-white px-5 py-3 text-xs font-semibold text-[#0B3D2E] transition-colors hover:bg-[#F2F7F3]"
                >
                  Write a Verified Review
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="rounded-md bg-[#0B3D2E] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#145A32]"
              >
                Return to Storefront
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="df-name" className="block text-xs font-semibold text-[#14231C]">
                    Full Name
                  </label>
                  <input
                    id="df-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Eleanor Vance"
                    className="mt-1.5 w-full rounded-md border border-[#D7E0D9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="df-email" className="block text-xs font-semibold text-[#14231C]">
                    Email Address
                  </label>
                  <input
                    id="df-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="eleanor@example.com"
                    className="mt-1.5 w-full rounded-md border border-[#D7E0D9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="df-phone" className="block text-xs font-semibold text-[#14231C]">
                    Phone Number
                  </label>
                  <input
                    id="df-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="+1 (555) 234-8910"
                    className="mt-1.5 w-full rounded-md border border-[#D7E0D9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="df-address" className="block text-xs font-semibold text-[#14231C]">
                    Street Address
                  </label>
                  <input
                    id="df-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="742 Evergreen Terrace, Suite 4B"
                    className="mt-1.5 w-full rounded-md border border-[#D7E0D9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="df-city" className="block text-xs font-semibold text-[#14231C]">
                    City
                  </label>
                  <input
                    id="df-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Portland"
                    className="mt-1.5 w-full rounded-md border border-[#D7E0D9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="df-zip" className="block text-xs font-semibold text-[#14231C]">
                    Postal Code
                  </label>
                  <input
                    id="df-zip"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => {
                      setPostalCode(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="97205"
                    className="mt-1.5 w-full rounded-md border border-[#D7E0D9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#14231C]">Payment Method</p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#0B3D2E] bg-[#F2F7F3] text-[#0B3D2E]'
                        : 'border-[#DDE4DE] text-[#5C6B63] hover:border-[#0B3D2E]'
                    }`}
                  >
                    <CreditCard className="h-4 w-4 shrink-0" />
                    <span>Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#0B3D2E] bg-[#F2F7F3] text-[#0B3D2E]'
                        : 'border-[#DDE4DE] text-[#5C6B63] hover:border-[#0B3D2E]'
                    }`}
                  >
                    <Truck className="h-4 w-4 shrink-0" />
                    <span>Cash on Delivery</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('wallet')}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      paymentMethod === 'wallet'
                        ? 'border-[#0B3D2E] bg-[#F2F7F3] text-[#0B3D2E]'
                        : 'border-[#DDE4DE] text-[#5C6B63] hover:border-[#0B3D2E]'
                    }`}
                  >
                    <Wallet className="h-4 w-4 shrink-0" />
                    <span>Express Pay</span>
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-md border border-[#E5B8B8] bg-[#FDF2F2] px-3.5 py-2.5 text-xs font-medium text-[#9E2A2B]">
                  {error}
                </div>
              )}
            </div>

            {/* Order Summary Column */}
            <div className="rounded-xl border border-[#E5E8E3] bg-[#FAFBF9] p-5 md:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C6B63]">
                Order Summary
              </p>

              <ul className="mt-4 max-h-56 space-y-3 overflow-y-auto pr-1">
                {activeItems.map((item) => (
                  <li key={item.itemKey} className="flex items-center gap-3">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md border border-[#E8EAE4] bg-[#F5F3ED]">
                      <ProductVisual
                        image={item.image}
                        illustrationKey={item.illustrationKey}
                        alt={item.name}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#14231C]">{item.name}</p>
                      <p className="text-[11px] text-[#5C6B63]">
                        {item.variant} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#14231C] tabular-nums">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Coupon Code Input inside Checkout */}
              <div className="mt-4 border-t border-[#E2E8E3] pt-4">
                {couponCode ? (
                  <div className="flex items-center justify-between rounded-md border border-[#CFE2D4] bg-[#F2F7F3] px-3 py-2 text-xs">
                    <span className="flex items-center gap-1.5 font-semibold text-[#145A32]">
                      <Tag className="h-3.5 w-3.5" />
                      <span>Code {couponCode} (20% off)</span>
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
                  <div className="space-y-1.5">
                    <label htmlFor="checkout-coupon" className="block text-[11px] font-semibold text-[#5C6B63]">
                      Coupon Code (Use <strong className="text-[#0B3D2E]">D4RD</strong>)
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="checkout-coupon"
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="D4RD"
                        className="flex-1 rounded-md border border-[#D7E0D9] bg-white px-3 py-1.5 text-xs font-medium uppercase text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          if (!couponInput.trim()) return;
                          const res = await onApplyCoupon(couponInput.trim());
                          if (!res.ok) {
                            setCouponMessage(res.error || 'Invalid coupon code.');
                          } else {
                            setCouponMessage(null);
                            setCouponInput('');
                          }
                        }}
                        className="rounded-md border border-[#0B3D2E] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B3D2E] hover:bg-[#F2F7F3]"
                      >
                        Apply
                      </button>
                    </div>
                    {couponMessage && <p className="text-[11px] text-[#9E2A2B]">{couponMessage}</p>}
                  </div>
                )}
              </div>

              <div className="mt-4 space-y-2 border-t border-[#E2E8E3] pt-4 text-xs">
                <div className="flex justify-between text-[#5C6B63]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#14231C] tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-[#145A32]">
                    <span>Coupon ({couponCode} · 20% off)</span>
                    <span className="font-semibold tabular-nums">−${couponDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C6B63]">
                  <span>Delivery</span>
                  <span className="font-semibold text-[#14231C] tabular-nums">
                    {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E2E8E3] pt-2.5 text-sm font-semibold text-[#0B3D2E]">
                  <span>Order Total</span>
                  <span className="tabular-nums">${orderTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || activeItems.length === 0}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B3D2E] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#145A32] disabled:opacity-50"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>{submitting ? 'Confirming Order...' : `Confirm Order · $${orderTotal.toFixed(2)}`}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
