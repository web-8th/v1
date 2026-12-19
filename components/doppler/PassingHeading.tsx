'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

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
  const passing = useTransform(scrollYProgress, [0.05, 0.7], ['62%', '118%']);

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
          style={{ fontStretch: reduceMotion ? '110%' : passing }}
        >
          {line}
          {index < lines.length - 1 && ' '}
        </motion.span>
      ))}
    </h2>
  );
}
