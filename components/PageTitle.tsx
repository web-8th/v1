import type { ReactNode } from 'react';

import { DopplerHeadline, DopplerRings } from '@/components/doppler';
import { Text } from '@/components/Text';
import { cn } from '@/lib/utils';
import { getDelayClass } from '@/utils/animations';

/** Opening of an inner page: headline, one short paragraph, and the logo's rings. */
export function PageTitle({
  lines,
  children,
  action,
}: {
  lines: string[];
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className='relative overflow-hidden border-b'>
      <div
        className='fade-in-from-right pointer-events-none absolute -top-16 -right-40 w-96
          opacity-60 md:w-136 lg:top-1/2 lg:-mt-76 lg:-right-16 lg:w-160 lg:opacity-100'
      >
        <DopplerRings from={1.1} to={-1} />
      </div>
      <div className='page-x relative pt-36 pb-16 lg:pt-44 lg:pb-24'>
        <DopplerHeadline
          lines={lines}
          className='w-fit text-[clamp(2rem,10vw,5.5rem)] leading-[0.95]'
        />
        <div className={cn('fade-in-from-bottom mt-6 max-w-xl', getDelayClass(2))}>
          <Text size='lg'>{children}</Text>
          {action && <div className='mt-8'>{action}</div>}
        </div>
      </div>
    </section>
  );
}
