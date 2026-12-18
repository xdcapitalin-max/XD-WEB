interface XdCapitalLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Renders the exact original XD CAPITAL brand logo using clean,
 * matte-free transparent PNG extractions (no JPEG background box or blend hacks).
 */
export function XdCapitalLogo({
  variant = 'light',
  size = 'md',
  className = '',
}: XdCapitalLogoProps) {
  const sizeClass =
    size === 'sm'
      ? 'h-7 w-auto'
      : size === 'lg'
      ? 'h-11 w-auto'
      : 'h-9 w-auto';

  const isLight = variant === 'light';

  return (
    <img
      src={isLight ? '/assets/xd-logo-light.png' : '/assets/xd-logo-dark.png'}
      alt="xd Capital"
      referrerPolicy="no-referrer"
      className={`inline-block shrink-0 select-none object-contain ${sizeClass} ${className}`}
    />
  );
}
