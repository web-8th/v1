'use client';

import { type ReactNode, useRef } from 'react';
import {
  type MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

import { cn } from '@/lib/utils';

const WAVE_SPEED = 62; // px per second
const EMIT_EVERY = 0.36; // seconds between rings
const LAP = 36; // seconds for one figure 8
const MAX_AGE = 15; // age of the oldest ring, in seconds
const START = 3; // the point in the lap shown before any scrolling
const TRAVEL = 14; // how much of the lap plays while the section scrolls away
const SOURCE_RADIUS = 34;

const round = (value: number) => Math.round(value * 10) / 10;

/** A point on an upright figure 8, centred on 0, 0. */
function pathPoint(time: number, phase: number, rx: number, ry: number) {
  const t = (time / LAP) * Math.PI * 2 + phase;
  return { x: rx * Math.sin(2 * t), y: ry * Math.cos(t) };
}

/** Every ring a source has given off by a given moment, oldest first. */
function getRings(moment: number, phase: number, rx: number, ry: number) {
  const count = Math.floor(MAX_AGE / EMIT_EVERY);
  return Array.from({ length: count }, (_, i) => {
    const age = (count - 1 - i) * EMIT_EVERY;
    const at = pathPoint(moment - age, phase, rx, ry);
    const next = pathPoint(moment - age + 0.05, phase, rx, ry);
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
  moment,
  rx,
  ry,
  sources,
  className,
}: {
  id: string;
  moment: MotionValue<number>;
  rx: number;
  ry: number;
  sources: ReactNode[];
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useMotionValueEvent(moment, 'change', (now) => {
    const field = ref.current;
    // offsetParent is null for the copy that is hidden at this screen size.
    if (!field?.offsetParent || reduceMotion) return;
    field.querySelectorAll('svg[data-rings]').forEach((svg, source) => {
      const gradients = svg.querySelectorAll('linearGradient');
      const circles = svg.querySelectorAll('circle');
      getRings(now, source * Math.PI, rx, ry).forEach((ring, i) => {
        circles[i].setAttribute('cx', String(ring.cx));
        circles[i].setAttribute('cy', String(ring.cy));
        gradients[i].setAttribute('x1', String(ring.ahead.x));
        gradients[i].setAttribute('y1', String(ring.ahead.y));
        gradients[i].setAttribute('x2', String(ring.behind.x));
        gradients[i].setAttribute('y2', String(ring.behind.y));
      });
    });
    field.querySelectorAll<HTMLElement>('[data-source]').forEach((mark, source) => {
      const { x, y } = pathPoint(now, source * Math.PI, rx, ry);
      mark.style.left = `${round(x)}px`;
      mark.style.top = `${round(y)}px`;
    });
  });

  return (
    <div ref={ref} className={cn('absolute size-0', className)}>
      {sources.map((_, source) => (
        <svg
          key={source}
          data-rings
          width='1'
          height='1'
          fill='none'
          strokeWidth='1.5'
          className='absolute overflow-visible'
        >
          {getRings(START, source * Math.PI, rx, ry).map((ring, i) => (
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
        const { x, y } = pathPoint(START, source * Math.PI, rx, ry);
        return (
          <div
            key={source}
            data-source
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
 * Sources on a figure 8. They hold still until the visitor scrolls, then fly along it. Rings bunch up ahead of a source (blue) and spread
 * out behind it (orange). One source per entry, with the entry drawn on it. Parent must be
 * `relative`.
 */
export function DopplerField({ sources }: { sources: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const target = useTransform(scrollYProgress, [0, 1], [START, START + TRAVEL]);
  const moment = useSpring(target, { stiffness: 60, damping: 18 });

  return (
    <div
      ref={ref}
      aria-hidden='true'
      // Rings are fainter where the text sits: below on phones, to the left on desktop.
      className='pointer-events-none absolute inset-0 overflow-hidden
        mask-[linear-gradient(black_45%,rgb(0_0_0/0.35)_65%)]
        lg:mask-[linear-gradient(to_right,rgb(0_0_0/0.35)_35%,black_60%)]'
    >
      <Field
        id='field-phone'
        moment={moment}
        rx={110}
        ry={100}
        sources={sources}
        className='top-[25%] left-1/2 lg:hidden'
      />
      <Field
        id='field-wide'
        moment={moment}
        rx={190}
        ry={225}
        sources={sources}
        className='top-1/2 left-[74%] hidden lg:block'
      />
    </div>
  );
}
