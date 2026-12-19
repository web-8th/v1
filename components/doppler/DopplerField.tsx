import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

const WAVE_SPEED = 62; // px per second
const EMIT_EVERY = 0.36; // seconds between rings
const LAP = 36; // seconds for one figure 8
const MAX_AGE = 15; // age of the oldest ring, in seconds
const MOMENT = 3; // the point in the lap that is drawn
const SOURCE_RADIUS = 34;

const round = (value: number) => Math.round(value * 10) / 10;

/** A point on an upright figure 8, centred on 0, 0. */
function pathPoint(time: number, phase: number, rx: number, ry: number) {
  const t = (time / LAP) * Math.PI * 2 + phase;
  return { x: rx * Math.sin(2 * t), y: ry * Math.cos(t) };
}

/** Every ring a source has given off so far, oldest first. */
function getRings(phase: number, rx: number, ry: number) {
  const count = Math.floor(MAX_AGE / EMIT_EVERY);
  return Array.from({ length: count }, (_, i) => {
    const age = (count - 1 - i) * EMIT_EVERY;
    const at = pathPoint(MOMENT - age, phase, rx, ry);
    const next = pathPoint(MOMENT - age + 0.05, phase, rx, ry);
    const r = SOURCE_RADIUS + age * WAVE_SPEED;
    const distance = Math.hypot(next.x - at.x, next.y - at.y) || 1;
    const dx = ((next.x - at.x) / distance) * r;
    const dy = ((next.y - at.y) / distance) * r;
    return {
      cx: round(at.x),
      cy: round(at.y),
      r: round(r),
      ahead: { x: round(at.x + dx), y: round(at.y + dy) },
      behind: { x: round(at.x - dx), y: round(at.y - dy) },
      opacity: Math.round((1 - age / MAX_AGE) ** 1.6 * 100) / 100,
    };
  });
}

function Field({
  id,
  rx,
  ry,
  sources,
  className,
}: {
  id: string;
  rx: number;
  ry: number;
  sources: ReactNode[];
  className: string;
}) {
  return (
    <div className={cn('absolute size-0', className)}>
      {sources.map((_, source) => (
        <svg
          key={source}
          width='1'
          height='1'
          fill='none'
          strokeWidth='1.5'
          className='absolute overflow-visible'
        >
          {getRings(source * Math.PI, rx, ry).map((ring, i) => (
            <g key={i}>
              <linearGradient
                id={`${id}-${source}-${i}`}
                gradientUnits='userSpaceOnUse'
                x1={ring.ahead.x}
                y1={ring.ahead.y}
                x2={ring.behind.x}
                y2={ring.behind.y}
              >
                <stop offset='0' stopColor='var(--approach)' />
                <stop offset='0.42' stopColor='currentColor' stopOpacity='0.4' />
                <stop offset='0.58' stopColor='currentColor' stopOpacity='0.4' />
                <stop offset='1' stopColor='var(--recede)' />
              </linearGradient>
              <circle
                cx={ring.cx}
                cy={ring.cy}
                r={ring.r}
                opacity={ring.opacity}
                stroke={`url(#${id}-${source}-${i})`}
              />
            </g>
          ))}
        </svg>
      ))}
      {sources.map((content, source) => {
        const { x, y } = pathPoint(MOMENT, source * Math.PI, rx, ry);
        return (
          <div
            key={source}
            style={{ left: round(x), top: round(y) }}
            className='absolute flex size-16 -translate-1/2 items-center justify-center'
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}

/**
 * A still of sources flying a figure 8. Rings bunch up ahead of a source (blue) and spread
 * out behind it (orange). One source per entry, with the entry drawn on it. Parent must be
 * `relative`.
 */
export function DopplerField({ sources }: { sources: ReactNode[] }) {
  return (
    <div
      aria-hidden='true'
      // Rings are fainter where the text sits: below on phones, to the left on desktop.
      className='pointer-events-none absolute inset-0 overflow-hidden
        mask-[linear-gradient(black_45%,rgb(0_0_0/0.35)_65%)]
        lg:mask-[linear-gradient(to_right,rgb(0_0_0/0.35)_35%,black_60%)]'
    >
      <Field
        id='field-phone'
        rx={110}
        ry={100}
        sources={sources}
        className='top-[25%] left-1/2 lg:hidden'
      />
      <Field
        id='field-wide'
        rx={190}
        ry={225}
        sources={sources}
        className='top-1/2 left-[74%] hidden lg:block'
      />
    </div>
  );
}
