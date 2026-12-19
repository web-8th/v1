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
const EMIT_EVERY = 0.6; // seconds between rings
const LAP = 36; // seconds for one figure 8
const MAX_AGE = 12; // age of the oldest ring, in seconds
const START = 3; // the point in the lap shown before any scrolling
const TRAVEL = 14; // how much of the lap plays while the section scrolls away
const SOURCE_RADIUS = 34;
const WIDE = '(min-width: 64rem)'; // Tailwind's lg

const round = (value: number) => Math.round(value * 10) / 10;

/** A point on an upright figure 8, centred on 0, 0. */
function pathPoint(time: number, phase: number, rx: number, ry: number) {
  const t = (time / LAP) * Math.PI * 2 + phase;
  return { x: rx * Math.sin(2 * t), y: ry * Math.cos(t) };
}

const COUNT = Math.floor(MAX_AGE / EMIT_EVERY);

// Oldest first, so the newest ring is drawn on top. Size and fade never change.
const RINGS = Array.from({ length: COUNT }, (_, i) => {
  const age = (COUNT - 1 - i) * EMIT_EVERY;
  return {
    age,
    r: round(SOURCE_RADIUS + age * WAVE_SPEED),
    opacity: Math.round((1 - age / MAX_AGE) ** 1.4 * 100) / 100,
  };
});

/**
 * Where a ring was given off, turned to face the way its source was heading. Every ring can
 * then share one gradient, and scrolling changes a single attribute per ring.
 */
function ringTransform(time: number, phase: number, rx: number, ry: number) {
  const at = pathPoint(time, phase, rx, ry);
  const next = pathPoint(time + 0.05, phase, rx, ry);
  const heading = (Math.atan2(next.y - at.y, next.x - at.x) * 180) / Math.PI;
  return `translate(${round(at.x)} ${round(at.y)}) rotate(${round(heading)})`;
}

/** A transform, not left and top, so moving a mark never makes the page lay out again. */
function markTransform(time: number, phase: number, rx: number, ry: number) {
  const { x, y } = pathPoint(time, phase, rx, ry);
  return `translate(${round(x)}px, ${round(y)}px)`;
}

function Field({
  id,
  moment,
  wide = false,
  rx,
  ry,
  sources,
  className,
}: {
  id: string;
  moment: MotionValue<number>;
  /** Shown on lg screens and up, instead of below. */
  wide?: boolean;
  rx: number;
  ry: number;
  sources: ReactNode[];
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useMotionValueEvent(moment, 'change', (now) => {
    const field = ref.current;
    // Skip the copy that is hidden at this screen size.
    if (!field || reduceMotion || window.matchMedia(WIDE).matches !== wide) return;
    field.querySelectorAll('svg[data-rings]').forEach((svg, source) => {
      Array.from(svg.getElementsByTagName('circle')).forEach((circle, i) => {
        const time = now - RINGS[i].age;
        circle.setAttribute('transform', ringTransform(time, source * Math.PI, rx, ry));
      });
    });
    field.querySelectorAll<HTMLElement>('[data-source]').forEach((mark, source) => {
      mark.style.transform = markTransform(now, source * Math.PI, rx, ry);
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
          stroke={`url(#${id}-${source})`}
          strokeWidth='1.5'
          className='absolute overflow-visible'
        >
          {/* Across each ring, from its front edge (right) to its back edge (left). */}
          <linearGradient id={`${id}-${source}`} x1='1' x2='0'>
            <stop offset='0' stopColor='var(--approach)' />
            <stop offset='0.42' stopColor='currentColor' stopOpacity='0.4' />
            <stop offset='0.58' stopColor='currentColor' stopOpacity='0.4' />
            <stop offset='1' stopColor='var(--recede)' />
          </linearGradient>
          {RINGS.map(({ age, r, opacity }) => (
            <circle
              key={age}
              r={r}
              opacity={opacity}
              transform={ringTransform(START - age, source * Math.PI, rx, ry)}
            />
          ))}
        </svg>
      ))}
      {sources.map((content, source) => (
        <div
          key={source}
          data-source
          style={{ transform: markTransform(START, source * Math.PI, rx, ry) }}
          className='absolute -top-8 -left-8 flex size-16 items-center justify-center'
        >
          {content}
        </div>
      ))}
    </div>
  );
}

/**
 * Sources on a figure 8. They hold still until the visitor scrolls, then fly along it.
 * Rings bunch up ahead of a source (blue) and spread out behind it (orange). One source per
 * entry, with the entry drawn on it. Parent must be `relative`.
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
      className='pointer-events-none absolute inset-0 overflow-hidden
        will-change-transform'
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
        wide
        rx={190}
        ry={225}
        sources={sources}
        className='top-1/2 left-[74%] hidden lg:block'
      />
      {/* Fades the rings behind the text. Much cheaper to scroll than a CSS mask. */}
      <div
        className='from-background/65 absolute inset-0 bg-linear-to-t from-35%
          to-transparent to-55% lg:bg-linear-to-r lg:to-60%'
      />
    </div>
  );
}
