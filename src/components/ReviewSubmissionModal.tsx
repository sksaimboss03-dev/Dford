import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import {
  Camera,
  CheckCircle2,
  ImagePlus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { OrderRecord, Product, ProductReview } from '../types.ts';
import { ProductVisual } from './ProductVisual.tsx';

interface ReviewSubmissionModalProps {
  open: boolean;
  product: Product | null;
  orders: OrderRecord[];
  existingReviews: ProductReview[];
  initialOrderId?: string | null;
  onClose: () => void;
  onOrderToVerify: (product: Product) => void;
  onReviewSubmitted: (result: { review: ProductReview; reviews: ProductReview[] }) => void;
}

const RATING_LABELS: Record<number, string> = {
  1: 'Poor — Needs Improvement',
  2: 'Fair — Below Expectations',
  3: 'Good — Solid Comfort',
  4: 'Very Good — Noticeable Relief',
  5: 'Exceptional — Deep Daily Comfort',
};

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image format.'));
      img.onload = () => {
        const maxDim = 960;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas compression unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function ReviewSubmissionModal({
  open,
  product,
  orders,
  existingReviews,
  initialOrderId,
  onClose,
  onOrderToVerify,
  onReviewSubmitted,
}: ReviewSubmissionModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [processingPhotos, setProcessingPhotos] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedReview, setSubmittedReview] = useState<ProductReview | null>(null);

  const matchingOrders = product
    ? orders.filter((order) => order.items.some((item) => item.productId === product.id))
    : [];

  const eligibleOrders = product
    ? matchingOrders.filter(
        (order) =>
          !existingReviews.some(
            (r) => r.productId === product.id && r.orderId.toUpperCase() === order.orderId.toUpperCase()
          )
      )
    : [];

  useEffect(() => {
    if (!open || !product) return;
    setError(null);
    setSubmittedReview(null);
    setRating(5);
    setHoverRating(0);
    setTitle('');
    setComment('');
    setPhotos([]);

    const preferred =
      (initialOrderId && eligibleOrders.find((o) => o.orderId === initialOrderId)) ||
      eligibleOrders[0] ||
      null;

    if (preferred) {
      setSelectedOrderId(preferred.orderId);
      setAuthorName(preferred.customer.fullName);
    } else {
      setSelectedOrderId('');
      setAuthorName('');
    }
  }, [open, product?.id, initialOrderId]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open || !product) return null;

  const activeOrder = eligibleOrders.find((o) => o.orderId === selectedOrderId) ?? eligibleOrders[0] ?? null;
  const activeStars = hoverRating || rating;

  const processFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    const remainingSlots = 4 - photos.length;
    if (remainingSlots <= 0) {
      setError('You can attach up to 4 gallery photos per review.');
      return;
    }

    const candidates = Array.from(fileList)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, remainingSlots);

    if (candidates.length === 0) {
      setError('Please select valid JPG, PNG, or WEBP image files.');
      return;
    }

    setProcessingPhotos(true);
    try {
      const encoded = await Promise.all(candidates.map((file) => compressImageFile(file)));
      setPhotos((prev) => [...prev, ...encoded].slice(0, 4));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process selected photos.');
    } finally {
      setProcessingPhotos(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    void processFiles(e.target.files);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    void processFiles(e.dataTransfer.files);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeOrder) return;
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          orderId: activeOrder.orderId,
          authorName,
          rating,
          title,
          comment,
          photos,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not submit your review.');
      }
      setSubmittedReview(data.review);
      onReviewSubmitted(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit review right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Submit review for ${product.name}`}
    >
      <div className="fixed inset-0 bg-[#0B1E17]/55 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-[#DCE5DD] bg-white shadow-2xl sm:rounded-2xl">
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E7ECE8] bg-white/95 px-4 py-3.5 backdrop-blur-xs sm:px-6 sm:py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#145A32] sm:text-[11px]">
              Verified Buyer Review
            </p>
            <h2 className="font-display text-xl font-semibold text-[#14231C] sm:text-2xl">
              Share Your Comfort Experience
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close review modal"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E8E3] text-[#14231C] transition-colors hover:border-[#0B3D2E] hover:bg-[#F2F7F3] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Product Context Strip */}
        <div className="flex items-center gap-3 border-b border-[#EEF2EE] bg-[#FAFBF9] px-4 py-3 sm:gap-3.5 sm:px-6 sm:py-3.5">
          <div className="h-12 w-14 shrink-0 overflow-hidden rounded-lg border border-[#E5E8E3] bg-[#F5F3ED] sm:h-14 sm:w-16">
            <ProductVisual
              image={product.image}
              illustrationKey={product.illustrationKey}
              alt={product.name}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5C6B63]">
              {product.categoryLabel}
            </p>
            <p className="truncate text-xs font-semibold text-[#14231C] sm:text-sm">{product.name}</p>
          </div>
          <span className="shrink-0 text-xs font-semibold text-[#0B3D2E] tabular-nums sm:text-sm">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {submittedReview ? (
          <div className="p-6 sm:p-8">
            <div className="rounded-xl border border-[#CFE2D4] bg-[#F2F7F3] p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#145A32]" />
              <h3 className="mt-3 font-display text-2xl font-medium text-[#14231C]">
                Thank you for your verified review
              </h3>
              <p className="mt-1.5 text-sm text-[#5C6B63]">
                Published under order <strong className="text-[#14231C]">{submittedReview.orderId}</strong>.
              </p>

              <div className="mt-4 flex items-center justify-center gap-1 text-[#D49B35]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-4 w-4 ${idx < submittedReview.rating ? 'fill-current' : 'text-[#D6DBD6]'}`}
                  />
                ))}
              </div>
              <p className="mt-2 text-sm font-semibold text-[#14231C]">{submittedReview.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4C5C54]">{submittedReview.comment}</p>

              {submittedReview.photos.length > 0 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                  {submittedReview.photos.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`Uploaded review photo ${idx + 1}`}
                      className="h-16 w-16 rounded-lg border border-[#DCE5DD] object-cover"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-[#0B3D2E] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#145A32]"
              >
                Done
              </button>
            </div>
          </div>
        ) : !activeOrder ? (
          <div className="p-6 sm:p-8">
            <div className="rounded-xl border border-[#DCE5DD] bg-[#FAFBF9] p-6 text-center">
              <ShieldCheck className="mx-auto h-10 w-10 text-[#145A32]" />
              <h3 className="mt-3 font-display text-2xl font-medium text-[#14231C]">
                {matchingOrders.length > 0
                  ? 'All verified orders for this item have been reviewed'
                  : 'Verified Purchase Required'}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5C6B63]">
                {matchingOrders.length > 0
                  ? 'Thank you—you have already published a verified buyer review for your purchase of this product.'
                  : 'To keep our reviews trustworthy, star ratings and customer photo galleries are reserved exclusively for verified DFORD buyers who have ordered this item.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border border-[#DCE3DD] bg-white px-5 py-2.5 text-xs font-semibold text-[#14231C] hover:border-[#0B3D2E]"
                >
                  Back to Product
                </button>
                {matchingOrders.length === 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOrderToVerify(product);
                    }}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0B3D2E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#145A32]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Order Now to Verify Purchase</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:space-y-5 sm:p-6">
            {/* Verified Buyer Order Verification Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#CFE2D4] bg-[#F2F7F3] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#145A32]" />
                <div className="text-xs">
                  <p className="font-semibold text-[#0B3D2E]">
                    Verified Buyer · Order {activeOrder.orderId}
                  </p>
                  <p className="text-[11px] text-[#5C6B63]">
                    Purchased variation:{' '}
                    {activeOrder.items.find((i) => i.productId === product.id)?.variant}
                  </p>
                </div>
              </div>

              {eligibleOrders.length > 1 && (
                <select
                  aria-label="Select verified order"
                  value={activeOrder.orderId}
                  onChange={(e) => {
                    const chosen = eligibleOrders.find((o) => o.orderId === e.target.value);
                    setSelectedOrderId(e.target.value);
                    if (chosen) setAuthorName(chosen.customer.fullName);
                  }}
                  className="rounded-md border border-[#CFE0D4] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                >
                  {eligibleOrders.map((o) => (
                    <option key={o.orderId} value={o.orderId}>
                      Order {o.orderId}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Interactive Star Rating */}
            <div>
              <label className="block text-xs font-semibold text-[#14231C]">
                Overall Star Rating <span className="text-[#9E2A2B]">*</span>
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <div
                  className="flex items-center gap-1"
                  role="radiogroup"
                  aria-label="Star rating"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((value) => {
                    const filled = value <= activeStars;
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`Rate ${value} out of 5 stars`}
                        onMouseEnter={() => setHoverRating(value)}
                        onClick={() => setRating(value)}
                        className="rounded p-1 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#0B3D2E]"
                      >
                        <Star
                          className={`h-7 w-7 transition-colors ${
                            filled ? 'fill-[#D49B35] text-[#D49B35]' : 'text-[#D6DBD6]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-medium text-[#145A32]">
                  {RATING_LABELS[activeStars]}
                </span>
              </div>
            </div>

            {/* Buyer Name & Headline */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="rev-author" className="block text-xs font-semibold text-[#14231C]">
                  Display Name <span className="text-[#9E2A2B]">*</span>
                </label>
                <input
                  id="rev-author"
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-md border border-[#D7E0D9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="rev-title" className="block text-xs font-semibold text-[#14231C]">
                  Review Headline <span className="text-[#9E2A2B]">*</span>
                </label>
                <input
                  id="rev-title"
                  type="text"
                  required
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Melted shoulder tension after long desk days"
                  className="mt-1.5 w-full rounded-md border border-[#D7E0D9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                />
              </div>
            </div>

            {/* Detailed Review */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="rev-comment" className="block text-xs font-semibold text-[#14231C]">
                  Your Review <span className="text-[#9E2A2B]">*</span>
                </label>
                <span className="text-[11px] text-[#7B8A82] tabular-nums">
                  {comment.length} / 1200
                </span>
              </div>
              <textarea
                id="rev-comment"
                rows={3}
                required
                maxLength={1200}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share how this comfort product feels, build quality, battery/heat performance, and daily relief..."
                className="mt-1.5 w-full rounded-md border border-[#D7E0D9] px-3.5 py-2.5 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
              />
            </div>

            {/* Photo Gallery Upload */}
            <div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#14231C]">
                  <Camera className="h-3.5 w-3.5 text-[#145A32]" />
                  <span>Photo Gallery Upload (Optional)</span>
                </label>
                <span className="text-[11px] font-medium text-[#5C6B63] tabular-nums">
                  {photos.length} / 4 photos
                </span>
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`mt-2 rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
                  dragOver
                    ? 'border-[#0B3D2E] bg-[#F2F7F3]'
                    : 'border-[#D5E0D7] bg-[#FAFBF9] hover:border-[#6B8E78]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Upload customer review photos"
                />

                <ImagePlus className="mx-auto h-6 w-6 text-[#145A32]" />
                <p className="mt-2 text-xs font-medium text-[#14231C]">
                  Drag and drop photos here, or{' '}
                  <button
                    type="button"
                    disabled={processingPhotos || photos.length >= 4}
                    onClick={() => fileInputRef.current?.click()}
                    className="font-semibold text-[#0B3D2E] underline underline-offset-4 hover:text-[#145A32] disabled:opacity-50"
                  >
                    browse from device
                  </button>
                </p>
                <p className="mt-1 text-[11px] text-[#5C6B63]">
                  Add up to 4 JPG, PNG, or WEBP photos showing unboxing or everyday use
                </p>

                {processingPhotos && (
                  <p className="mt-2 text-xs font-medium text-[#145A32]">
                    Preparing photos for gallery...
                  </p>
                )}
              </div>

              {photos.length > 0 && (
                <div className="mt-3 grid grid-cols-4 gap-2.5">
                  {photos.map((src, idx) => (
                    <div
                      key={idx}
                      className="group relative aspect-square overflow-hidden rounded-lg border border-[#DCE5DD] bg-[#F5F3ED]"
                    >
                      <img
                        src={src}
                        alt={`Review upload preview ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                        aria-label={`Remove photo ${idx + 1}`}
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#0B1E17]/80 text-white transition-colors hover:bg-[#9E2A2B]"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {error && (
              <div className="rounded-md border border-[#E5B8B8] bg-[#FDF2F2] px-3.5 py-2.5 text-xs font-medium text-[#9E2A2B]">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-[#EEF2EE] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-[#DCE3DD] bg-white px-4 py-2.5 text-xs font-semibold text-[#5C6B63] hover:text-[#14231C]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || processingPhotos}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0B3D2E] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#145A32] disabled:opacity-50"
              >
                <Star className="h-3.5 w-3.5 fill-current" />
                <span>{submitting ? 'Publishing Review...' : 'Submit Verified Review'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
