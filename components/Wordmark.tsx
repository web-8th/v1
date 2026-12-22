'use client';

import { motion } from 'motion/react';

import {
  RING_COUNT,
  RING_INNER,
  RING_SHIFT,
  RING_STEP,
} from '@/components/doppler/geometry';
import { EighthMark } from '@/components/EighthMark';
import { cn } from '@/lib/utils';

// Path from public/icons/logo_black_svg_600px.svg, without the tagline, which is too small
// to read here.
const WEB =
  'm517 283.9l-75.9-207.8h-144.1l-76.1 207.8-76-207.8h-144l144 328.1h152.1l72-164 72.1 164h152.1l144-328.1h-144zm229.9 120.4h384v-84.2h-256.1v-42h256.1v-76h-256.1v-42h256.1v-83.9h-384zm579.9-78.2v-43.9h172.1c11 0 20 11 20 22 0 10.9-9 21.9-20 21.9zm148.2-172.1c11 0 20 11 20 22 0 11-9 22.2-20 22.2h-148.2v-44.2zm102.1 80.6c23.4-14.9 38-39.1 38-70.6 0.8-57.1-47.3-88.1-104.2-87.9h-312v328.2h336.2c56.4 0 104.7-30.8 104-88.2 0-41.2-24.9-69.6-62-81.5z';

// The logo's smallest rings are left out, which makes room for an 8th that reads at this size.
const HIDDEN_RINGS = 3;
const RINGS = Array.from(
  { length: RING_COUNT - HIDDEN_RINGS },
  (_, i) => i + HIDDEN_RINGS
);

/** The Web8th logo in the current text color. Its rings spread out again on hover. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox='0 0 2219 560'
      fill='currentColor'
      role='img'
      aria-label='Web8th'
      initial='rest'
      whileHover='spread'
      className={cn('h-9 w-auto', className)}
    >
      <path d={WEB} />
      <EighthMark x={1697} y={172} width={275} height={171} />
      {/* Maps the ring artwork (viewBox 173 153 420 420, 680 wide) onto the logo. */}
      <g
        transform='translate(1543 -65) scale(1.619) translate(-173 -153)'
        fill='none'
        stroke='currentColor'
        strokeWidth='3'
      >
        {RINGS.map((i, order) => (
          <motion.circle
            key={i}
            cx={340 + RING_SHIFT.x * i}
            cy={340 + RING_SHIFT.y * i}
            r={RING_INNER + RING_STEP * i}
            variants={{
              rest: { opacity: 1 },
              spread: {
                opacity: [0, 1],
                transition: { duration: 0.25, delay: order * 0.035 },
              },
            }}
          />
        ))}
      </g>
    </motion.svg>
  );
}
