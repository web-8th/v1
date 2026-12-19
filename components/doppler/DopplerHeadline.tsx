'use client';

import { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

import { cn } from '@/lib/utils';

const REST = 0.42;

/** Letters ahead of the source are squeezed, letters behind it are stretched. */
const letterWidth = (position: number, source: number) =>
  `${(93.5 + 31.5 * Math.tanh((position - source) * 2.6)).toFixed(1)}%`;

function Letter({
  char,
  position,
  source,
}: {
  char: string;
  position: number;
  source: MotionValue<number>;
}) {
  const fontStretch = useTransform(source, (value) => letterWidth(position, value));
  return <motion.span style={{ fontStretch }}>{char}</motion.span>;
}

/** Page headline whose letters compress and stretch as a wave passes, then track the mouse. */
export function DopplerHeadline({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();
  const target = useMotionValue(REST);
  const source = useSpring(target, { stiffness: 50, damping: 16 });
  const longest = Math.max(...lines.map((line) => line.length));

  // One pass on load, right to left, the way the logo's source travels.
  useEffect(() => {
    if (reduceMotion) return;
    target.jump(1.5);
    source.jump(1.5);
    const controls = animate(target, REST, {
      duration: 1.4,
      delay: 0.15,
      ease: [0.3, 0, 0.2, 1],
    });
    return () => controls.stop();
  }, [reduceMotion, source, target]);

  return (
    <h1
      ref={ref}
      aria-label={lines.join(' ')}
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== 'mouse' || !ref.current) return;
        const box = ref.current.getBoundingClientRect();
        target.set(0.2 + ((event.clientX - box.left) / box.width) * 0.6);
      }}
      onPointerLeave={() => target.set(REST)}
      className={cn('font-display font-black uppercase', className)}
    >
      {lines.map((line) => (
        <span key={line} aria-hidden='true' className='block whitespace-nowrap'>
          {Array.from(line).map((char, index) => (
            <Letter
              key={index}
              char={char}
              position={index / (longest - 1)}
              source={source}
            />
          ))}
        </span>
      ))}
    </h1>
  );
}
