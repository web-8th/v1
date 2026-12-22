'use client';

import { type CSSProperties, useEffect, useRef } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'motion/react';

import { cn } from '@/lib/utils';

const WIDE = '(min-width: 64rem)'; // Tailwind's lg

/**
 * Section heading that is narrow as it comes up the screen and widens as it goes by.
 * Lines are set by hand and never wrap, so the width change cannot move the page.
 *
 * Changing the font's width lays the text out again on every step, which stutters on
 * phones. Below lg the `passing-heading` class in globals.css stretches the finished
 * letters instead, which the browser does without layout or scripts.
 *
 * A parent that clips needs `overflow-clip`. With `overflow-hidden` the phone version
 * follows that parent's scrolling, which never happens, instead of the page's.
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

  // Set after mount, because the server cannot know the visitor's motion setting.
  useEffect(() => {
    const setStretch = (value: string) =>
      ref.current?.style.setProperty('--stretch', value);
    if (reduceMotion) {
      setStretch('110%');
      return;
    }
    const wide = window.matchMedia(WIDE);
    const update = () => {
      if (wide.matches) setStretch(passing.get());
    };
    update();
    wide.addEventListener('change', update);
    const stop = passing.on('change', update);
    return () => {
      wide.removeEventListener('change', update);
      stop();
    };
  }, [passing, reduceMotion]);

  return (
    <h2
      ref={ref}
      className={cn(
        `passing-heading font-display text-3xl leading-[1.05] font-extrabold
        font-stretch-[118%] sm:text-4xl lg:text-5xl lg:font-stretch-(--stretch)`,
        className
      )}
      style={{ '--stretch': '62%' } as CSSProperties}
    >
      {lines.map((line, index) => (
        <span key={line} className='block whitespace-nowrap'>
          {line}
          {index < lines.length - 1 && ' '}
        </span>
      ))}
    </h2>
  );
}
