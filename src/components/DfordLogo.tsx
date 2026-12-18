interface DfordLogoProps {
  surface?: 'light' | 'dark';
  onClick?: () => void;
}

export const DFORD_LOGO_SRC =
  '/assets/aistudio/remove-photos-background-removed__2___1___1__794e2617.png';

export function DfordLogo({ surface = 'light', onClick }: DfordLogoProps) {
  const isDark = surface === 'dark';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="DFORD Home"
      className="group flex shrink-0 items-center gap-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E] sm:gap-2"
    >
      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden sm:h-9 sm:w-9">
        <img
          src={DFORD_LOGO_SRC}
          alt="DFORD metallic monogram logo"
          referrerPolicy="no-referrer"
          className={`h-full w-full scale-[1.52] object-contain transition-transform duration-200 group-hover:scale-[1.6] ${
            isDark
              ? 'brightness-0 invert opacity-95 drop-shadow-[0_1px_6px_rgba(226,232,240,0.3)]'
              : 'contrast-125 drop-shadow-[0_1px_2px_rgba(11,61,46,0.12)]'
          }`}
        />
      </span>
      <span
        className={`font-display text-lg font-bold tracking-[0.14em] whitespace-nowrap sm:text-2xl sm:tracking-[0.16em] ${
          isDark ? 'text-zinc-100' : 'text-[#0B3D2E]'
        }`}
      >
        DFORD
      </span>
    </button>
  );
}
