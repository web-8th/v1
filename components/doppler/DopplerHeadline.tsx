import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';

const CENTER = 0.42;
const SWEEP = 0.35; // seconds between the last letter starting and the first

/** Narrow on the left, wide on the right, like the spacing of the logo's rings. */
const letterWidth = (position: number) =>
  `${(93.5 + 31.5 * Math.tanh((position - CENTER) * 2.6)).toFixed(1)}%`;

/**
 * Page headline. Its letters start narrow and widen once on load, right to left. This is
 * CSS only, so it runs from the first paint and does not wait for the page's scripts.
 */
export function DopplerHeadline({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  const longest = Math.max(...lines.map((line) => line.length));

  return (
    <h1
      aria-label={lines.join(' ')}
      className={cn('font-display font-black uppercase', className)}
    >
      {lines.map((line) => (
        <span key={line} aria-hidden='true' className='block whitespace-nowrap'>
          {Array.from(line).map((char, index) => {
            const position = index / (longest - 1);
            const style: CSSProperties = {
              fontStretch: letterWidth(position),
              animationDelay: `${((1 - position) * SWEEP).toFixed(2)}s`,
            };
            return (
              <span key={index} className='letter-widen' style={style}>
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
