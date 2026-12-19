'use client';

import { useTheme } from 'next-themes';

import { FireworksBackground } from '@/components/animate-ui/components/backgrounds/fireworks';

export function NonProfitFireworks() {
  const { resolvedTheme } = useTheme();

  return (
    <FireworksBackground
      className='absolute inset-0'
      population={3}
      fireworkSpeed={2}
      fireworkSize={6}
      particleSize={1.5}
      particleSpeed={1.5}
      color={resolvedTheme === 'dark' ? '#ffffff' : '#000000'}
    />
  );
}
