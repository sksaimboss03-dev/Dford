import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Heart,
  PackageCheck,
  Search,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import type { OrderRecord, Product, ProductReview } from '../types.ts';
import { ProductVisual } from './ProductVisual.tsx';

interface AccountOrdersModalProps {
  open: boolean;
  initialTab: 'orders' | 'wishlist';
  orders: OrderRecord[];
  reviews: ProductReview[];
  wishlistProducts: Product[];
  onClose: () => void;
  onChangeTab: (tab: 'orders' | 'wishlist') => void;
  onAddToCart: (product: Product) => void;
  onRemoveWishlist: (productId: string) => void;
  onWriteReview: (productId: string, orderId: string) => void;
}

const TIMELINE_STEPS = [
  {
    key: 'confirmed',
    label: 'Order Confirmed',
    detail: 'Payment & delivery address verified',
  },
  {
    key: 'dispatch',
    label: 'AliExpress Supplier Dispatch',
    detail: 'Supplier preparing package at fulfillment center',
  },
  {
    key: 'transit',
    label: 'International Transit',
    detail: '15–35 business days standard global shipping',
  },
  {
    key: 'delivered',
    label: 'Delivered',
    detail: 'Final local carrier handoff to your door',
  },
] as const;

export function AccountOrdersModal({
  open,
  initialTab,
  orders,
  reviews,
  wishlistProducts,
  onClose,
  onChangeTab,
  onAddToCart,
  onRemoveWishlist,
  onWriteReview,
}: AccountOrdersModalProps) {
  const [trackingQuery, setTrackingQuery] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<OrderRecord | null>(null);
  const [trackingError, setTrackingError] = useState<string | null>(null);
  const [trackingLoading, setTrackingLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setTrackingError(null);
    }
  }, [open]);

  if (!open) return null;

  const lookupOrderById = async (rawId: string) => {
    const cleanId = rawId.trim().toUpperCase();
    if (!cleanId) return;

    setTrackingError(null);
    setTrackingLoading(true);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(cleanId)}`);
      const data = await res.json();
      if (!res.ok || !data?.order) {
        setTrackedOrder(null);
        setTrackingError(data?.error || `No order found matching "${cleanId}".`);
        return;
      }
      setTrackedOrder(data.order);
    } catch {
      const localMatch = orders.find((o) => o.orderId.toUpperCase() === cleanId);
      if (localMatch) {
        setTrackedOrder(localMatch);
      } else {
        setTrackedOrder(null);
        setTrackingError('Unable to look up tracking details right now.');
      }
    } finally {
      setTrackingLoading(false);
    }
  };

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault();
    lookupOrderById(trackingQuery);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Account and Saved Items"
    >
      <div className="fixed inset-0 bg-[#0B1E17]/50 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-[#DCE5DD] bg-white shadow-2xl sm:max-h-[88vh] sm:rounded-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-[#E7ECE8] bg-white/95 px-4 py-3.5 backdrop-blur-xs sm:px-6 sm:py-4">
          <div className="flex items-center gap-3.5 sm:gap-6">
            <button
              type="button"
              onClick={() => onChangeTab('orders')}
              className={`border-b-2 pb-1 text-xs font-semibold transition-colors sm:text-sm ${
                initialTab === 'orders'
                  ? 'border-[#0B3D2E] text-[#0B3D2E]'
                  : 'border-transparent text-[#5C6B63] hover:text-[#14231C]'
              }`}
            >
              Orders &amp; Tracking ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('wishlist')}
              className={`border-b-2 pb-1 text-xs font-semibold transition-colors sm:text-sm ${
                initialTab === 'wishlist'
                  ? 'border-[#0B3D2E] text-[#0B3D2E]'
                  : 'border-transparent text-[#5C6B63] hover:text-[#14231C]'
              }`}
            >
              Saved Wishlist ({wishlistProducts.length})
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E8E3] text-[#14231C] transition-colors hover:border-[#0B3D2E] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          {initialTab === 'orders' ? (
            <div className="space-y-6">
              {/* Order Tracking Lookup */}
              <div className="rounded-xl border border-[#DCE8DF] bg-[#F2F7F3] p-4">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#145A32]" />
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E]">
                    Track Your Order
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[#5C6B63]">
                  Enter your DFORD order ID (e.g. DF-1042) to view supplier dispatch status and delivery timeline.
                </p>

                <form onSubmit={handleTrackSubmit} className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5C6B63]" />
                    <input
                      type="text"
                      value={trackingQuery}
                      onChange={(e) => {
                        setTrackingQuery(e.target.value.toUpperCase());
                        setTrackingError(null);
                      }}
                      placeholder="Enter Order ID (e.g. DF-4821)"
                      aria-label="Order ID for tracking"
                      className="w-full rounded-md border border-[#CFE0D4] bg-white py-2 pl-9 pr-3 text-xs font-semibold uppercase tracking-wider text-[#14231C] placeholder:normal-case placeholder:font-normal placeholder:tracking-normal focus:border-[#0B3D2E] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={trackingLoading || !trackingQuery.trim()}
                    className="rounded-md bg-[#0B3D2E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#145A32] disabled:opacity-50"
                  >
                    {trackingLoading ? 'Checking...' : 'Track Order'}
                  </button>
                </form>

                {trackingError && (
                  <p className="mt-2 text-xs font-medium text-[#9E2A2B]">{trackingError}</p>
                )}

                {trackedOrder && (
                  <div className="mt-4 rounded-lg border border-[#D4E2D7] bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF2EE] pb-3">
                      <div>
                        <p className="text-xs font-semibold text-[#14231C]">
                          Order {trackedOrder.orderId}
                        </p>
                        <p className="text-[11px] text-[#5C6B63]">
                          {trackedOrder.customer.city}, {trackedOrder.customer.postalCode} · Est.{' '}
                          {trackedOrder.estimatedDelivery}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTrackedOrder(null)}
                        className="text-[11px] font-semibold text-[#5C6B63] underline hover:text-[#0B3D2E]"
                      >
                        Clear
                      </button>
                    </div>

                    <ol className="mt-3.5 space-y-3">
                      {TIMELINE_STEPS.map((step, index) => {
                        const isComplete = index === 0;
                        const isCurrent = index === 1;
                        return (
                          <li key={step.key} className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                isComplete
                                  ? 'bg-[#145A32] text-white'
                                  : isCurrent
                                    ? 'border border-[#145A32] bg-[#F2F7F3] text-[#145A32]'
                                    : 'border border-[#D5DDD7] bg-[#FAFBF9] text-[#8A9790]'
                              }`}
                            >
                              {isComplete ? (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              ) : (
                                <Clock className="h-3 w-3" />
                              )}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-xs font-semibold ${
                                  isComplete || isCurrent ? 'text-[#14231C]' : 'text-[#6A7870]'
                                }`}
                              >
                                {step.label}
                                {isCurrent && (
                                  <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider text-[#145A32]">
                                    In Progress
                                  </span>
                                )}
                              </p>
                              <p className="text-[11px] text-[#5C6B63]">{step.detail}</p>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}
              </div>

              {/* Order History List */}
              {orders.length === 0 ? (
                <div className="py-8 text-center">
                  <PackageCheck className="mx-auto h-10 w-10 text-[#145A32]" />
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#14231C]">
                    No orders placed yet
                  </h3>
                  <p className="mt-1 text-sm text-[#5C6B63]">
                    Orders placed via Express Order Now or your Shopping Bag will appear here for tracking.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.orderId} className="rounded-xl border border-[#E5E8E3] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF2EE] pb-3">
                        <div>
                          <p className="text-sm font-semibold text-[#14231C]">{order.orderId}</p>
                          <p className="text-xs text-[#5C6B63]">
                            {order.status} · Est. arrival {order.estimatedDelivery}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setTrackingQuery(order.orderId);
                              setTrackedOrder(order);
                              setTrackingError(null);
                            }}
                            className="rounded border border-[#DCE5DD] px-2.5 py-1 text-[11px] font-semibold text-[#0B3D2E] hover:border-[#0B3D2E] hover:bg-[#F2F7F3]"
                          >
                            Track Status
                          </button>
                          <span className="text-sm font-semibold text-[#0B3D2E] tabular-nums">
                            ${order.totals.total.toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <ul className="mt-3 space-y-2.5 text-xs text-[#5C6B63]">
                        {order.items.map((item) => {
                          const alreadyReviewed = reviews.some(
                            (r) =>
                              r.productId === item.productId &&
                              r.orderId.toUpperCase() === order.orderId.toUpperCase()
                          );
                          return (
                            <li
                              key={item.itemKey}
                              className="flex flex-wrap items-center justify-between gap-2"
                            >
                              <span>
                                {item.name} ({item.variant}) × {item.quantity}
                              </span>
                              <div className="flex items-center gap-3">
                                <span className="font-medium text-[#14231C] tabular-nums">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                                {alreadyReviewed ? (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#145A32]">
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    <span>Reviewed</span>
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onClose();
                                      onWriteReview(item.productId, order.orderId);
                                    }}
                                    className="inline-flex items-center gap-1 rounded border border-[#CFE0D4] bg-[#F2F7F3] px-2.5 py-1 text-[11px] font-semibold text-[#0B3D2E] transition-colors hover:border-[#0B3D2E]"
                                  >
                                    <Star className="h-3 w-3 fill-[#D49B35] text-[#D49B35]" />
                                    <span>Write a Review</span>
                                  </button>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : wishlistProducts.length === 0 ? (
            <div className="py-12 text-center">
              <Heart className="mx-auto h-10 w-10 text-[#145A32]" />
              <h3 className="mt-3 font-display text-2xl font-medium text-[#14231C]">
                Your wishlist is empty
              </h3>
              <p className="mt-1 text-sm text-[#5C6B63]">
                Tap the heart icon on any item to save pieces for later consideration.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#EEF2EE]">
              {wishlistProducts.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-4"
                >
                  <div className="flex items-center gap-3 sm:gap-3.5">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F5F3ED] sm:h-16 sm:w-16">
                      <ProductVisual
                        image={item.image}
                        illustrationKey={item.illustrationKey}
                        alt={item.name}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C6B63]">
                        {item.categoryLabel}
                      </p>
                      <h4 className="truncate text-sm font-semibold text-[#14231C]">{item.name}</h4>
                      <p className="text-xs font-semibold text-[#0B3D2E] tabular-nums">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(item.id)}
                      className="rounded-md border border-[#DCE3DD] px-3 py-2 text-xs font-medium text-[#5C6B63] hover:text-[#9E2A2B]"
                    >
                      Remove
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#0B3D2E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#145A32]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
