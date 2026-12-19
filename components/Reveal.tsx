'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';

/** Slides content up the first time it scrolls into view. Use `index` to stagger a list. */
export function Reveal({
  children,
  className,
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
