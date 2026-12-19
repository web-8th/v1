import { cn } from '@/lib/utils';
import { RING_SHIFT } from './geometry';

/** A small ring set. More rings means more work behind the page. */
export function RingGlyph({ count, className }: { count: number; className?: string }) {
  return (
    <svg
      viewBox='0 -6 120 112'
      fill='none'
      stroke='currentColor'
      strokeWidth='2.5'
      aria-hidden='true'
      className={cn('h-24 w-auto', className)}
    >
      <circle cx='24' cy='42' r='12' fill='currentColor' />
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx={24 + (i + 1) * RING_SHIFT.x * 0.8}
          cy={42 + (i + 1) * RING_SHIFT.y * 0.5}
          r={12 + (i + 1) * 6}
        />
      ))}
    </svg>
  );
}
