'use client';

import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

import { cn } from '@/lib/utils';

/**
 * Section heading that is narrow as it comes up the screen and widens as it goes by.
 * Lines are set by hand and never wrap, so the width change cannot move the page.
 */
export function PassingHeading({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start start'],
  });
  const width = useTransform(scrollYProgress, [0.05, 0.7], [62, 118]);
  // Half steps look just as smooth, and skip the layout work of changes too small to see.
  const passing = useTransform(width, (value) => `${Math.round(value * 2) / 2}%`);
  const fontStretch = useMotionValue('62%');

  // Set after mount, because the server cannot know the visitor's motion setting.
  useEffect(() => {
    if (reduceMotion) {
      fontStretch.set('110%');
      return;
    }
    fontStretch.set(passing.get());
    return passing.on('change', (value) => fontStretch.set(value));
  }, [fontStretch, passing, reduceMotion]);

  return (
    <h2
      ref={ref}
      className={cn(
        'font-display text-3xl leading-[1.05] font-extrabold sm:text-4xl lg:text-5xl',
        className
      )}
    >
      {lines.map((line, index) => (
        <motion.span
          key={line}
          className='block whitespace-nowrap'
          style={{ fontStretch }}
        >
          {line}
          {index < lines.length - 1 && ' '}
        </motion.span>
      ))}
    </h2>
  );
}
