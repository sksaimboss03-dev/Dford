import { useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../types.ts';
import { ProductVisual } from './ProductVisual.tsx';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onOrderNow: (product: Product) => void;
  onInspect: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onOrderNow,
  onInspect,
}: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 11;
    const rx = (0.5 - y) * 11;
    setTilt({
      rx,
      ry,
      px: Math.round(x * 100),
      py: Math.round(y * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 50, py: 50, active: false });
  };

  return (
    <article className="dford-card-perspective h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
        }}
        className="dford-card-3d group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#E5E8E3] bg-white p-2 shadow-[0_2px_10px_rgba(11,61,46,0.03)] hover:border-[#BFD1C4] hover:shadow-[0_18px_38px_rgba(11,61,46,0.10)] sm:rounded-xl sm:p-3.5"
      >
        {/* Dynamic specular glare (desktop hover) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden rounded-xl transition-opacity duration-300 sm:block"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.px}% ${tilt.py}%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 58%)`,
          }}
        />

        {/* Compact Visual Stage: smaller 112px height on mobile for crisp 2-up rows */}
        <div className="relative h-[112px] w-full overflow-hidden rounded-md bg-[#F5F3ED] sm:h-auto sm:aspect-[4/3] sm:rounded-lg">
          <button
            type="button"
            onClick={() => onInspect(product)}
            aria-label={`Inspect ${product.name}`}
            className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E]"
          >
            <div className="dford-card-3d-inner-media h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
              <ProductVisual
                image={product.image}
                illustrationKey={product.illustrationKey}
                alt={product.name}
              />
            </div>
          </button>

          {/* Compact badge */}
          <span className="pointer-events-none absolute left-1.5 top-1.5 rounded bg-white/92 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.06em] text-[#145A32] backdrop-blur-xs sm:left-2.5 sm:top-2.5 sm:px-2 sm:text-[10px] sm:tracking-[0.12em]">
            {product.badge}
          </span>

          {/* Wishlist action */}
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={
              isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
            }
            className={`absolute right-1.5 top-1.5 z-20 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#0B3D2E] sm:right-2.5 sm:top-2.5 sm:h-8 sm:w-8 ${
              isWishlisted
                ? 'border-[#0B3D2E] bg-[#0B3D2E] text-white'
                : 'border-[#E2E6E1] bg-white/95 text-[#2C3E35] hover:border-[#0B3D2E] hover:text-[#0B3D2E]'
            }`}
          >
            <Heart className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Metadata & Pricing */}
        <div className="mt-2 flex flex-1 flex-col sm:mt-3.5">
          <p className="truncate text-[9px] font-semibold uppercase tracking-[0.08em] text-[#5C6B63] sm:text-[11px] sm:tracking-[0.12em]">
            {product.categoryLabel}
          </p>

          <button
            type="button"
            onClick={() => onInspect(product)}
            className="mt-0.5 line-clamp-2 min-h-[32px] text-left text-[12px] font-semibold leading-[1.3] text-[#14231C] transition-colors hover:text-[#0B3D2E] focus-visible:outline-2 focus-visible:outline-[#0B3D2E] sm:mt-1 sm:min-h-0 sm:text-[15px] sm:leading-snug"
          >
            {product.name}
          </button>

          <div className="mt-1 flex items-center gap-1 text-[10px] text-[#5C6B63] sm:mt-1.5 sm:gap-1.5 sm:text-xs">
            <div className="flex items-center gap-0.5 text-[#D49B35]" aria-label={`Rated ${product.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${
                    idx < Math.round(product.rating) ? 'fill-current' : 'text-[#D6DBD6]'
                  }`}
                />
              ))}
            </div>
            <span className="font-medium text-[#14231C] tabular-nums">{product.rating.toFixed(1)}</span>
            <span className="tabular-nums">({product.reviewsCount})</span>
          </div>

          <div className="mt-1.5 flex items-baseline gap-1.5 sm:mt-2.5 sm:gap-2">
            <span className="text-[15px] font-semibold tracking-tight text-[#14231C] tabular-nums sm:text-lg">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-[10px] text-[#8A9790] line-through tabular-nums sm:text-xs">
              ${product.originalPrice.toFixed(2)}
            </span>
          </div>

          {/* Savings Strip */}
          <div className="mt-1.5 truncate rounded border border-[#DCE8DF] bg-[#F2F7F3] px-2 py-1 text-[9px] font-medium text-[#145A32] sm:mt-2.5 sm:rounded-md sm:px-2.5 sm:py-1.5 sm:text-[11px]">
            20% off · Code <strong className="font-semibold tracking-wide text-[#0B3D2E]">D4RD</strong>
          </div>

          {/* Dual Purchase Actions: stacked full-width on mobile 2-col cards, side-by-side on sm+ */}
          <div className="mt-2 grid grid-cols-1 gap-1.5 pt-0.5 sm:mt-3.5 sm:grid-cols-2 sm:gap-2 sm:pt-1">
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex min-h-[34px] items-center justify-center gap-1 whitespace-nowrap rounded-md border border-[#0B3D2E] bg-white px-2 py-1.5 text-[11px] font-semibold text-[#0B3D2E] transition-all duration-200 hover:bg-[#F2F7F3] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E] sm:min-h-[40px] sm:gap-1.5 sm:px-2.5 sm:py-2 sm:text-xs"
            >
              <ShoppingBag className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              onClick={() => onOrderNow(product)}
              className="inline-flex min-h-[34px] items-center justify-center gap-1 whitespace-nowrap rounded-md bg-[#0B3D2E] px-2 py-1.5 text-[11px] font-semibold text-white transition-all duration-200 hover:bg-[#145A32] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E] sm:min-h-[40px] sm:gap-1.5 sm:px-2.5 sm:py-2 sm:text-xs"
            >
              <span>Order Now</span>
              <ArrowRight className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
