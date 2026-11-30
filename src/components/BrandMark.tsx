import { useTheme } from '../context/ThemeContext';

interface BrandMarkProps {
  className?: string;
}

/**
 * Renders the BetterConnect BC emblem, swapping automatically between
 * the dark-ink and light-ink transparent marks based on active theme.
 */
export function BrandMark({ className = 'h-5 w-auto' }: BrandMarkProps) {
  const { isDark } = useTheme();
  const src = isDark
    ? `${import.meta.env.BASE_URL}images/betterconnect-mark-dark.png`
    : `${import.meta.env.BASE_URL}images/betterconnect-mark.png`;

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      decoding="async"
      className={['block object-contain select-none shrink-0', className].join(' ')}
    />
  );
}
