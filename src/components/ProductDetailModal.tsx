import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import type { Product, ProductReview } from '../types.ts';
import { ProductVisual } from './ProductVisual.tsx';

interface ProductDetailModalProps {
  product: Product | null;
  reviews: ProductReview[];
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variant: string, quantity: number) => void;
  onOrderNow: (product: Product, variant: string, quantity: number) => void;
  onOpenReviewModal: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  reviews,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onOrderNow,
  onOpenReviewModal,
}: ProductDetailModalProps) {
  const [variant, setVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setVariant(product.variants[0]);
      setQuantity(1);
      setLightboxPhoto(null);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxPhoto) {
          setLightboxPhoto(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [product, lightboxPhoto, onClose]);

  if (!product) return null;

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const totalReviews = product.reviewsCount + productReviews.length;
  const weightedSum =
    product.rating * product.reviewsCount +
    productReviews.reduce((sum, r) => sum + r.rating, 0);
  const displayRating = totalReviews > 0 ? weightedSum / totalReviews : product.rating;
  const allGalleryPhotos = productReviews.flatMap((r) =>
    r.photos.map((src) => ({ src, authorName: r.authorName, title: r.title }))
  );

  const discountPct = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fixed inset-0 bg-[#0B1E17]/50 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-[#DCE5DD] bg-white shadow-2xl sm:rounded-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky float-right right-3 top-3 z-20 m-3 mb-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E8E3] bg-white/95 text-[#14231C] transition-colors hover:border-[#0B3D2E] sm:right-4 sm:top-4 sm:m-4 sm:h-9 sm:w-9"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Image Stage */}
          <div className="bg-[#F5F3ED] p-4 sm:p-6 md:col-span-6 md:flex md:items-center md:justify-center">
            <div className="mx-auto h-[190px] w-full max-w-[280px] overflow-hidden rounded-xl bg-[#F5F3ED] sm:h-auto sm:max-w-none sm:aspect-[4/3]">
              <ProductVisual
                image={product.image}
                illustrationKey={product.illustrationKey}
                alt={product.name}
              />
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-4 sm:p-8 md:col-span-6">
            <div>
              <div className="flex items-center justify-between pr-10">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#145A32] sm:text-[11px]">
                  {product.categoryLabel} · {product.sku}
                </span>
              </div>

              <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-[#14231C] sm:mt-2 sm:text-3xl">
                {product.name}
              </h2>

              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#5C6B63]">
                <div className="flex items-center gap-0.5 text-[#D49B35]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-3.5 w-3.5 ${
                        idx < Math.round(displayRating) ? 'fill-current' : 'text-[#D6DBD6]'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-[#14231C] tabular-nums">
                  {displayRating.toFixed(1)}
                </span>
                <span className="tabular-nums">({totalReviews} verified reviews)</span>
                <button
                  type="button"
                  onClick={() => onOpenReviewModal(product)}
                  className="ml-1 font-semibold text-[#0B3D2E] underline underline-offset-4 hover:text-[#145A32]"
                >
                  Write a Review
                </button>
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-[#0B3D2E] tabular-nums">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm text-[#8A9790] line-through tabular-nums">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="rounded bg-[#F2F7F3] px-2 py-0.5 text-xs font-semibold text-[#145A32] tabular-nums">
                  Save {discountPct}%
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4C5C54]">{product.description}</p>

              {/* Variant Selection */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5C6B63]">
                  Selection: <span className="text-[#14231C]">{variant}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setVariant(option)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        variant === option
                          ? 'border-[#0B3D2E] bg-[#0B3D2E] text-white'
                          : 'border-[#D9E2DB] bg-white text-[#14231C] hover:border-[#0B3D2E]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Materials & Delivery */}
              <div className="mt-5 space-y-2 border-t border-[#EEF2EE] pt-4 text-xs text-[#5C6B63]">
                <p>
                  <span className="font-semibold text-[#14231C]">Materials:</span> {product.materials}
                </p>
                <p className="flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#145A32]" />
                  <span>{product.deliveryNote}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#EEF2EE] pt-5">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center rounded-md border border-[#DCE3DD] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#14231C] hover:bg-[#F2F7F3]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[34px] text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#14231C] hover:bg-[#F2F7F3]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className={`flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${
                    isWishlisted
                      ? 'border-[#0B3D2E] bg-[#0B3D2E] text-white'
                      : 'border-[#DCE3DD] text-[#14231C] hover:border-[#0B3D2E]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                <span className="flex items-center gap-1.5 text-xs text-[#5C6B63]">
                  <ShieldCheck className="h-4 w-4 text-[#145A32]" />
                  <span>In stock</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, variant || product.variants[0], quantity);
                    onClose();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0B3D2E] bg-white px-4 py-2.5 text-xs font-semibold text-[#0B3D2E] transition-colors hover:bg-[#F2F7F3]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOrderNow(product, variant || product.variants[0], quantity);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0B3D2E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#145A32]"
                >
                  <span>Order Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Buyer Reviews & Customer Photo Gallery Section */}
        <div className="border-t border-[#E7ECE8] bg-[#FAFBF9] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#145A32]">
                Verified Customer Feedback
              </p>
              <h3 className="mt-1 font-display text-2xl font-medium text-[#14231C]">
                Buyer Reviews &amp; Photo Gallery
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onOpenReviewModal(product)}
              className="inline-flex items-center gap-2 rounded-md border border-[#0B3D2E] bg-white px-4 py-2 text-xs font-semibold text-[#0B3D2E] transition-colors hover:bg-[#F2F7F3]"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>Submit Verified Review</span>
            </button>
          </div>

          {allGalleryPhotos.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold text-[#5C6B63]">
                Customer Photo Gallery ({allGalleryPhotos.length})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {allGalleryPhotos.map((photo, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxPhoto(photo.src)}
                    aria-label={`View photo uploaded by ${photo.authorName}`}
                    className="h-16 w-16 overflow-hidden rounded-lg border border-[#DCE5DD] bg-white transition-transform hover:scale-105"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {productReviews.length === 0 ? (
            <div className="mt-5 rounded-xl border border-[#E5E8E3] bg-white p-6 text-center">
              <p className="text-sm font-medium text-[#14231C]">
                No session buyer photo reviews posted for this item yet.
              </p>
              <p className="mt-1 text-xs text-[#5C6B63]">
                Verified buyers who purchase this item can upload star ratings and up to 4 gallery photos.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {productReviews.map((review) => (
                <article
                  key={review.reviewId}
                  className="rounded-xl border border-[#E5E8E3] bg-white p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#14231C]">
                          {review.authorName}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#145A32]">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Verified Buyer · {review.orderId}</span>
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#5C6B63]">
                        {review.variant} · {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-0.5 text-[#D49B35]">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-3.5 w-3.5 ${
                            idx < review.rating ? 'fill-current' : 'text-[#D6DBD6]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <h4 className="mt-3 text-sm font-semibold text-[#14231C]">{review.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#4C5C54]">{review.comment}</p>

                  {review.photos.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {review.photos.map((src, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setLightboxPhoto(src)}
                          className="h-16 w-16 overflow-hidden rounded-lg border border-[#DCE5DD] transition-transform hover:scale-105"
                        >
                          <img
                            src={src}
                            alt={`Customer photo ${idx + 1} for ${review.title}`}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Photo Preview */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1E17]/80 p-6"
          onClick={() => setLightboxPhoto(null)}
        >
          <div className="relative max-h-[85vh] max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#14231C] shadow-lg"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxPhoto}
              alt="Enlarged customer review photo"
              className="max-h-[82vh] w-auto rounded-xl border border-white/20 object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
