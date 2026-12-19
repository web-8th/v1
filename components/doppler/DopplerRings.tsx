'use client';

import { type CSSProperties, type ReactNode, useEffect, useId, useRef } from 'react';
import {
  type MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

import { cn } from '@/lib/utils';
import { RING_COUNT, RING_INNER, RING_SHIFT, RING_STEP, ringOuter } from './geometry';

interface DopplerRingsProps {
  className?: string;
  count?: number;
  inner?: number;
  /**
   * Lean at the start and end of the scroll past. 1 and -1 are the logo, mirrored. With
   * the default rings, past 1.1 the source pokes out of the largest ring and gets cut off.
   */
  from?: number;
  to?: number;
  strokeWidth?: number;
  /** Sits inside the smallest ring and travels with it. */
  children?: ReactNode;
}

/** The logo's rings. The source moves through them as the visitor scrolls past. */
export function DopplerRings({
  className,
  count = RING_COUNT,
  inner = RING_INNER,
  from = 1,
  to = -1,
  strokeWidth = 1.5,
  children,
}: DopplerRingsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const target = useTransform(scrollYProgress, [0, 1], [from, to]);
  const lean = useSpring(target, { stiffness: 60, damping: 18 });

  return (
    <div ref={ref} className={cn('relative aspect-square', className)}>
      <Rings
        lean={lean}
        restLean={from}
        count={count}
        inner={inner}
        strokeWidth={strokeWidth}
      >
        {children}
      </Rings>
    </div>
  );
}

function Rings({
  lean,
  restLean,
  count,
  inner,
  strokeWidth,
  children,
}: {
  lean: MotionValue<number>;
  restLean: number;
  count: number;
  inner: number;
  strokeWidth: number;
  children?: ReactNode;
}) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const svg = useRef<SVGSVGElement>(null);
  const source = useRef<HTMLDivElement>(null);

  const outer = ringOuter(count, inner);
  const box = outer + strokeWidth;
  const rings = Array.from({ length: count }, (_, i) => i);
  // The largest ring stays put and the source moves inside it, so nothing leaves the box.
  const offset = (i: number, k: number) => ({
    x: -RING_SHIFT.x * (count - 1 - i) * k,
    y: -RING_SHIFT.y * (count - 1 - i) * k,
  });
  const sourceTransform = (k: number) => {
    const { x, y } = offset(0, k);
    const percent = 100 / (inner * 2);
    return `translate(${(x * percent).toFixed(2)}%, ${(y * percent).toFixed(2)}%)`;
  };

  // No color when centred, full color at the logo's lean.
  const tint = (k: number) => `${Math.round(Math.min(1, Math.abs(k)) * 100)}%`;

  const draw = (k: number) => {
    if (!svg.current) return;
    svg.current.querySelectorAll<SVGCircleElement>('circle').forEach((circle) => {
      const { x, y } = offset(Number(circle.dataset.ring), k);
      circle.setAttribute('cx', x.toFixed(2));
      circle.setAttribute('cy', y.toFixed(2));
    });
    const gradient = svg.current.querySelector('linearGradient');
    const direction = k < 0 ? -1 : 1;
    gradient?.setAttribute('x1', String(-outer * direction));
    gradient?.setAttribute('x2', String(outer * direction));
    svg.current.style.setProperty('--tint', tint(k));
    if (source.current) source.current.style.transform = sourceTransform(k);
  };

  useMotionValueEvent(lean, 'change', (k) => {
    if (!reduceMotion) draw(k);
  });
  useEffect(() => {
    draw(reduceMotion ? restLean : lean.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  return (
    <>
      <svg
        ref={svg}
        viewBox={`${-box} ${-box} ${box * 2} ${box * 2}`}
        fill='none'
        stroke={`url(#${id})`}
        strokeWidth={strokeWidth}
        aria-hidden='true'
        className='absolute inset-0 size-full'
        style={{ '--tint': tint(restLean) } as CSSProperties}
      >
        <defs>
          <linearGradient
            id={id}
            gradientUnits='userSpaceOnUse'
            x1={-outer}
            x2={outer}
            y1={0}
            y2={0}
          >
            <stop
              offset='0'
              stopColor='color-mix(in oklab, var(--approach) var(--tint), currentColor)'
            />
            <stop offset='0.4' stopColor='currentColor' />
            <stop offset='0.6' stopColor='currentColor' />
            <stop
              offset='1'
              stopColor='color-mix(in oklab, var(--recede) var(--tint), currentColor)'
            />
          </linearGradient>
        </defs>
        {rings.map((i) => {
          const { x, y } = offset(i, restLean);
          return <circle key={i} data-ring={i} cx={x} cy={y} r={inner + RING_STEP * i} />;
        })}
      </svg>
      {children && (
        <div
          ref={source}
          className='absolute flex items-center justify-center overflow-hidden
            rounded-full'
          style={{
            inset: `${((box - inner) / (box * 2)) * 100}%`,
            transform: sourceTransform(restLean),
          }}
        >
          {children}
        </div>
      )}
    </>
  );
}
