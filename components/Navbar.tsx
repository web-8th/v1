'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui';
import { Wordmark } from '@/components/Wordmark';
import { ModeToggle } from './ModeToggle';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className='bg-background fixed z-50 w-full border-b'>
      <div className='page-x flex h-16 items-center justify-between'>
        <Link href='/' aria-label='Web8th home' className='flex h-11 items-center'>
          <Wordmark />
        </Link>

        <nav aria-label='Main' className='hidden items-center gap-1 md:flex'>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className='font-display text-muted-foreground hover:text-foreground
                aria-[current=page]:text-foreground flex h-11 items-center px-3 text-sm
                font-semibold transition-colors aria-[current=page]:underline
                aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8'
            >
              {link.label}
            </Link>
          ))}
          <ModeToggle className='ml-2' />
        </nav>

        <div className='md:hidden'>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant='outline' size='icon' className='size-11'>
                <Menu className='size-6' />
                <span className='sr-only'>Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side='right'
              className='w-full max-w-80'
              aria-describedby={undefined}
            >
              <SheetHeader>
                <SheetTitle>
                  <Link
                    href='/'
                    aria-label='Web8th home'
                    onClick={() => setOpen(false)}
                    className='inline-flex h-11 items-center'
                  >
                    <Wordmark />
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <nav aria-label='Main' className='flex flex-col px-4'>
                {navLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    style={{ animationDelay: `${index * 60}ms` }}
                    className='fade-in-from-right font-display text-muted-foreground
                      aria-[current=page]:text-foreground flex h-14 items-center text-3xl
                      font-extrabold'
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className='mt-auto flex items-center justify-between border-t p-4'>
                <span className='text-sm'>Light or dark</span>
                <ModeToggle className='size-11' />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
