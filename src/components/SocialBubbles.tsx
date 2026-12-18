export interface SocialLinkItem {
  id: 'x' | 'pinterest' | 'tiktok' | 'instagram';
  label: string;
  href: string;
}

export const DFORD_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'x',
    label: 'Follow DFORD on X',
    href: 'https://x.com/DFORD_77',
  },
  {
    id: 'pinterest',
    label: 'Follow DFORD on Pinterest',
    href: 'https://pin.it/6iQ4ckhuX',
  },
  {
    id: 'tiktok',
    label: 'Follow DFORD on TikTok',
    href: 'https://www.tiktok.com/@dford971?_r=1&_t=ZS-9CJtgTz0S5o',
  },
  {
    id: 'instagram',
    label: 'Follow DFORD on Instagram',
    href: 'https://www.instagram.com/dford77_v64?cnvx=MTE2b3ZxbWp4eXdqaA==',
  },
];

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
          <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.238 2.636 7.856 6.357 9.317-.087-.791-.167-2.006.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.853 0 1.264.641 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
  }
}

interface SocialBubblesProps {
  surface?: 'dark' | 'light';
  showLabel?: boolean;
  className?: string;
}

export function SocialBubbles({
  surface = 'dark',
  showLabel = true,
  className = '',
}: SocialBubblesProps) {
  const isDark = surface === 'dark';

  return (
    <div className={className}>
      {showLabel && (
        <p
          className={`text-sm font-semibold tracking-tight ${
            isDark ? 'text-[#A9D6B8]' : 'text-[#0B3D2E]'
          }`}
        >
          Follow Us
        </p>
      )}
      <div className={`flex flex-wrap items-center gap-3 ${showLabel ? 'mt-2.5' : ''}`}>
        {DFORD_SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className={`group inline-flex h-10 w-10 items-center justify-center rounded-full border text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isDark
                ? 'border-[#4CAF73]/70 bg-gradient-to-br from-[#239B56] to-[#146C3B] shadow-[0_6px_16px_rgba(0,0,0,0.28)] hover:border-[#A9DFBF] hover:from-[#27AE60] hover:to-[#198754] hover:shadow-[0_8px_20px_rgba(39,174,96,0.42)] focus-visible:outline-[#9AC4A8]'
                : 'border-[#1E8449] bg-gradient-to-br from-[#239B56] to-[#145A32] shadow-[0_6px_14px_rgba(20,90,50,0.24)] hover:border-[#27AE60] hover:from-[#27AE60] hover:to-[#196F3D] hover:shadow-[0_8px_18px_rgba(30,132,73,0.34)] focus-visible:outline-[#0B3D2E]'
            }`}
          >
            <span className="transition-transform duration-200 group-hover:scale-110">
              <SocialIcon id={item.id} />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
