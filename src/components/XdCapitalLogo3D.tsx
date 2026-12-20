interface XdCapitalLogo3DProps {
  className?: string;
}

/**
 * Clean, understated, completely static 3D XD Capital logo using the exact
 * transparent brand silhouette (`/assets/xd-logo-light.png`).
 *
 * Subtle extrusion depth and calm angle styled in the site's pearl-white,
 * hazy periwinkle-lavender, plum-mauve, and dusty rose-copper palette —
 * zero boxes, zero motion, zero dramatic effects.
 */
const EXTRUSION_SLICES: ReadonlyArray<{ index: number; color: string }> = [
  { index: 1, color: '#DBD6E4' },
  { index: 2, color: '#C4B6C9' },
  { index: 3, color: '#B38C8B' },
  { index: 4, color: '#9E757A' },
  { index: 5, color: '#86626E' },
  { index: 6, color: '#6E5061' },
  { index: 7, color: '#563D4E' },
  { index: 8, color: '#3F2C3B' },
];

const MASK_STYLE = {
  WebkitMaskImage: 'url(/assets/xd-logo-light.png)',
  maskImage: 'url(/assets/xd-logo-light.png)',
  WebkitMaskSize: 'contain',
  maskSize: 'contain',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
  WebkitMaskPosition: 'center',
  maskPosition: 'center',
} as const;

export function XdCapitalLogo3D({ className = '' }: XdCapitalLogo3DProps) {
  return (
    <div
      role="img"
      aria-label="XD Capital logo"
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ perspective: '1000px' }}
    >
      {/* Subtle static ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-24 -inset-y-12"
        style={{
          background:
            'radial-gradient(ellipse 40% 44% at 36% 50%, rgba(166, 170, 198, 0.16) 0%, transparent 72%), radial-gradient(ellipse 40% 44% at 64% 50%, rgba(200, 138, 126, 0.14) 0%, transparent 72%)',
        }}
      />

      {/* Calm, static, subtly tilted 3D logo */}
      <div
        className="xd-logo3d-static relative w-[240px] aspect-[474/140] sm:w-[330px] lg:w-[360px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Subtle shallow 3D extrusion layers */}
        {EXTRUSION_SLICES.map(({ index, color }) => (
          <div
            key={index}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              ...MASK_STYLE,
              background: color,
              transform: `translate3d(0, 0, calc(var(--xd-z-step) * -${index}))`,
            }}
          />
        ))}

        {/* Clean, understated front face matching the site palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            ...MASK_STYLE,
            background:
              'linear-gradient(110deg, #FBF9FC 0%, #E7E8F3 34%, #EDE6EC 60%, #DCBDB6 100%)',
            transform: 'translate3d(0, 0, 0.5px)',
          }}
        />
      </div>
    </div>
  );
}
