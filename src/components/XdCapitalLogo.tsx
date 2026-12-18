interface XdCapitalLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function XdCapitalLogo({
  variant = 'light',
  size = 'md',
}: XdCapitalLogoProps) {
  const sizeClass =
    size === 'sm'
      ? 'h-8 w-[132px]'
      : size === 'lg'
      ? 'h-12 w-[184px]'
      : 'h-10 w-[152px]';

  const isLight = variant === 'light';

  return (
    <span
      className={`relative inline-block overflow-hidden whitespace-nowrap shrink-0 select-none ${sizeClass}`}
      role="img"
      aria-label="xd Capital"
    >
      <img
        src="/assets/aistudio/Gemini_Generated_Image_da574ae0.jpeg"
        alt="xd Capital"
        referrerPolicy="no-referrer"
        className={`pointer-events-none absolute top-1/2 max-w-none -translate-y-1/2 ${
          isLight
            ? 'left-[-16.5%] w-[265%] mix-blend-screen brightness-110 contrast-150'
            : 'right-[-16.5%] w-[265%] mix-blend-multiply brightness-110 contrast-150'
        }`}
      />
    </span>
  );
}
