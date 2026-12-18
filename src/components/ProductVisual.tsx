import { useState } from 'react';
import type { Product } from '../types.ts';

interface ProductVisualProps {
  image: string | null;
  illustrationKey?: Product['illustrationKey'];
  alt: string;
  className?: string;
}

function StudioIllustration({ kind }: { kind?: Product['illustrationKey'] }) {
  if (kind === 'scalp-massager') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label="Cordless 4-Head Scalp and Temple Massager">
        <defs>
          <radialGradient id="scalpShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#14231C" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#14231C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="scalpBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#265442" />
            <stop offset="55%" stopColor="#143D2E" />
            <stop offset="100%" stopColor="#0B291F" />
          </linearGradient>
          <linearGradient id="dockStone" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D7CEBC" />
            <stop offset="50%" stopColor="#ECE5D6" />
            <stop offset="100%" stopColor="#C1B5A0" />
          </linearGradient>
        </defs>
        <ellipse cx="160" cy="192" rx="76" ry="14" fill="url(#scalpShadow)" />
        {/* Charging cradle */}
        <ellipse cx="160" cy="180" rx="58" ry="14" fill="url(#dockStone)" stroke="#BFB39E" strokeWidth="0.9" />
        <ellipse cx="160" cy="176" rx="48" ry="10" fill="#E3DAC8" />
        {/* Silicone massage nodes */}
        <g fill="#5C7568">
          <ellipse cx="132" cy="168" rx="9" ry="12" />
          <ellipse cx="151" cy="172" rx="9" ry="12" />
          <ellipse cx="170" cy="172" rx="9" ry="12" />
          <ellipse cx="188" cy="168" rx="9" ry="12" />
        </g>
        {/* Main sculpted body */}
        <path
          d="M110 110 C110 66, 210 66, 210 110 L198 158 C196 167, 124 167, 122 158 Z"
          fill="url(#scalpBody)"
          stroke="#0A241B"
          strokeWidth="0.8"
        />
        {/* Brushed brass control ring */}
        <ellipse cx="160" cy="96" rx="22" ry="10" fill="none" stroke="#C5B084" strokeWidth="2.5" />
        <circle cx="160" cy="96" r="8" fill="#1D4A39" stroke="#C5B084" strokeWidth="1" />
        {/* Specular highlight */}
        <path
          d="M124 102 C126 84, 140 76, 154 74"
          fill="none"
          stroke="#8BB09B"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.45"
        />
      </svg>
    );
  }

  if (kind === 'lumbar-wrap') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label="Heated Graphene Lumbar and Back Relief Belt">
        <defs>
          <radialGradient id="heatAura" cx="50%" cy="50%" r="45%">
            <stop offset="0%" stopColor="#E6B88A" stopOpacity="0.35" />
            <stop offset="65%" stopColor="#DFCCB2" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#F5F3ED" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="beltFabric" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6E8572" />
            <stop offset="50%" stopColor="#4F6855" />
            <stop offset="100%" stopColor="#2F4937" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="122" r="95" fill="url(#heatAura)" />
        <ellipse cx="160" cy="186" rx="92" ry="14" fill="#14231C" opacity="0.12" />
        {/* Wrap contour */}
        <path
          d="M66 94 C108 78, 212 78, 254 94 L244 160 C206 172, 114 172, 76 160 Z"
          fill="url(#beltFabric)"
          stroke="#263D2D"
          strokeWidth="1"
        />
        {/* Inner cushioned lumbar support pad */}
        <rect x="108" y="92" width="104" height="66" rx="14" fill="#3B5442" opacity="0.7" />
        {/* Thermal indicator stitch lines */}
        <path d="M126 112 Q160 104 194 112" fill="none" stroke="#C5B084" strokeWidth="1.5" opacity="0.8" />
        <path d="M126 126 Q160 118 194 126" fill="none" stroke="#C5B084" strokeWidth="1.5" opacity="0.8" />
        <path d="M126 140 Q160 132 194 140" fill="none" stroke="#C5B084" strokeWidth="1.5" opacity="0.8" />
        {/* Control hub */}
        <rect x="214" y="108" width="24" height="36" rx="6" fill="#0B3D2E" stroke="#C5B084" strokeWidth="1.2" />
        <circle cx="226" cy="122" r="4" fill="#E8C698" />
      </svg>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5F3ED] to-[#E6ECE7] p-6 text-center">
      <span className="font-display text-2xl italic text-[#0B3D2E]">DFORD</span>
      <span className="mt-1 text-xs uppercase tracking-[0.2em] text-[#5C6B63]">Comfort &amp; Recovery</span>
    </div>
  );
}

export function ProductVisual({ image, illustrationKey, alt, className = '' }: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (!image || failed) {
    return (
      <div className={`flex h-full w-full items-center justify-center bg-[#F5F3ED] ${className}`}>
        <StudioIllustration kind={illustrationKey} />
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
