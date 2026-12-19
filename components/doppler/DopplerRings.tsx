import { type ReactNode, useId } from 'react';

import { cn } from '@/lib/utils';
import { RING_COUNT, RING_INNER, RING_SHIFT, RING_STEP, ringOuter } from './geometry';

const STROKE = 1.5;

interface DopplerRingsProps {
  className?: string;
  count?: number;
  inner?: number;
  /** 1 leans left like the logo, -1 is its mirror image, 0 is centred. */
  lean?: number;
  /** Sits inside the smallest ring. */
  children?: ReactNode;
}

/** The logo's rings: blue where they bunch up, orange where they spread out. */
export function DopplerRings({
  className,
  count = RING_COUNT,
  inner = RING_INNER,
  lean = -1,
  children,
}: DopplerRingsProps) {
  const id = useId();
  const outer = ringOuter(count, inner);
  const box = outer + STROKE;
  const front = lean < 0 ? outer : -outer;
  // Offsets count back from the largest ring, so every ring stays inside the box.
  const shift = (i: number) => ({
    x: -RING_SHIFT.x * (count - 1 - i) * lean,
    y: -RING_SHIFT.y * (count - 1 - i) * lean,
  });
  const source = shift(0);

  return (
    <div className={cn('relative aspect-square', className)}>
      <svg
        viewBox={`${-box} ${-box} ${box * 2} ${box * 2}`}
        fill='none'
        stroke={`url(#${id})`}
        strokeWidth={STROKE}
        aria-hidden='true'
        className='absolute inset-0 size-full'
      >
        <linearGradient
          id={id}
          gradientUnits='userSpaceOnUse'
          x1={front}
          x2={-front}
          y1={0}
          y2={0}
        >
          <stop offset='0' stopColor='var(--approach)' />
          <stop offset='0.4' stopColor='currentColor' />
          <stop offset='0.6' stopColor='currentColor' />
          <stop offset='1' stopColor='var(--recede)' />
        </linearGradient>
        {Array.from({ length: count }, (_, i) => (
          <circle key={i} cx={shift(i).x} cy={shift(i).y} r={inner + RING_STEP * i} />
        ))}
      </svg>
      {children && (
        <div
          className='absolute flex -translate-1/2 items-center justify-center
            overflow-hidden rounded-full'
          style={{
            left: `${((source.x + box) / (box * 2)) * 100}%`,
            top: `${((source.y + box) / (box * 2)) * 100}%`,
            width: `${(inner / box) * 100}%`,
            height: `${(inner / box) * 100}%`,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
