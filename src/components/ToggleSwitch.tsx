interface ToggleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  accent?: 'orange' | 'gold';
}

/**
 * Tactile pill toggle switch themed in dusty rose-copper and hazy periwinkle-lavender.
 */
export function ToggleSwitch({
  checked,
  onChange,
  label,
  accent = 'orange',
}: ToggleSwitchProps) {
  const activeBg =
    accent === 'gold'
      ? 'bg-gradient-to-r from-[#8F8FA8] to-[#A6AAC6]'
      : 'bg-gradient-to-r from-[#C88A7E] to-[#9B738B]';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onChange(!checked);
      }}
      className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A7E] ${
        checked
          ? `${activeBg} border-white/25`
          : 'bg-white/[0.08] border-white/15 hover:bg-white/[0.12]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-5 w-5 rounded-full bg-[#F7F4F6] shadow-md transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}
