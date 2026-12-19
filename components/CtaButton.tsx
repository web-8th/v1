import type { ComponentProps } from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';

/** Large pill-shaped link for a page's main actions. */
export function CtaButton({
  href,
  className,
  children,
  ...props
}: ComponentProps<typeof Button> & { href: string }) {
  return (
    <Button
      asChild
      className={cn(
        'font-display h-12 rounded-full px-7 text-base font-bold has-[>svg]:px-6',
        className
      )}
      {...props}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}
