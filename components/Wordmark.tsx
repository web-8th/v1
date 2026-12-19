'use client';

import { motion } from 'motion/react';

import {
  RING_COUNT,
  RING_INNER,
  RING_SHIFT,
  RING_STEP,
} from '@/components/doppler/geometry';
import { cn } from '@/lib/utils';

// Paths from public/icons/logo_black_svg_600px.svg, without the tagline, which is too small
// to read here.
const WEB =
  'm517 283.9l-75.9-207.8h-144.1l-76.1 207.8-76-207.8h-144l144 328.1h152.1l72-164 72.1 164h152.1l144-328.1h-144zm229.9 120.4h384v-84.2h-256.1v-42h256.1v-76h-256.1v-42h256.1v-83.9h-384zm579.9-78.2v-43.9h172.1c11 0 20 11 20 22 0 10.9-9 21.9-20 21.9zm148.2-172.1c11 0 20 11 20 22 0 11-9 22.2-20 22.2h-148.2v-44.2zm102.1 80.6c23.4-14.9 38-39.1 38-70.6 0.8-57.1-47.3-88.1-104.2-87.9h-312v328.2h336.2c56.4 0 104.7-30.8 104-88.2 0-41.2-24.9-69.6-62-81.5z';
const EIGHTH =
  'm1786.1 259.8c-22.8 0-30.5-5-30.5-12.6 0-7.6 7.5-12.3 30.5-12.3 23.2 0 30.4 4.9 30.4 12.3 0 7.4-7.4 12.6-30.4 12.6zm0-68.9c19.9 0 24.4 3.1 24.4 8.6 0 5.5-4.2 8.7-24.4 8.7-20.1 0-24.3-3.2-24.3-8.7 0-5.5 4.4-8.6 24.3-8.6zm52.6 28.1c10.9-5.7 16.4-14.4 16.4-26 0-23.5-18.8-34.6-69-34.6-50.3 0-69 11-69 34.6 0 11.8 5.5 20.5 16.5 26-22.2 6-30.6 17.5-30.6 34.8 0 27.7 18.6 42.3 83.1 42.3 64.4 0 83.2-14.8 83.2-42.3 0-17.3-8.7-28.8-30.6-34.8zm1870.2 178v-11.2h7.6v-5.2h-21.6v5.2h7.6v11.2zm25-5.6v5.6h6.4v-16.4h-6.4v5.6h-9.6v-5.6h-6.3v16.4h6.3v-5.6z';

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
      <path d={EIGHTH} />
      {/* Maps the ring artwork (viewBox 173 153 420 420, 680 wide) onto the logo. */}
      <g
        transform='translate(1543 -65) scale(1.619) translate(-173 -153)'
        fill='none'
        stroke='currentColor'
        strokeWidth='3'
      >
        {Array.from({ length: RING_COUNT }, (_, i) => (
          <motion.circle
            key={i}
            cx={340 + RING_SHIFT.x * i}
            cy={340 + RING_SHIFT.y * i}
            r={RING_INNER + RING_STEP * i}
            variants={{
              rest: { opacity: 1 },
              spread: {
                opacity: [0, 1],
                transition: { duration: 0.25, delay: i * 0.035 },
              },
            }}
          />
        ))}
      </g>
    </motion.svg>
  );
}
