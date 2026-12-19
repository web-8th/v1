import Image from 'next/image';
import Link from 'next/link';

import { Text } from './Text';
import { Wordmark } from './Wordmark';

const START_YEAR = 2025;

const links = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const yearLabel =
    currentYear > START_YEAR ? `${START_YEAR} - ${currentYear}` : `${START_YEAR}`;

  return (
    <footer className='border-t'>
      <div className='page-x py-12'>
        <Wordmark className='h-auto w-full max-w-md' />
        <div
          className='mt-10 flex flex-col gap-6 sm:flex-row sm:items-end
            sm:justify-between'
        >
          <nav aria-label='Footer' className='-mx-3 flex flex-wrap'>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className='flex h-11 items-center px-3 underline-offset-4 hover:underline'
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className='flex flex-wrap items-center gap-3'>
            <Text variant='muted' size='sm'>
              &copy; {yearLabel} Web8th, by
            </Text>
            <Link href='https://rinm.dev' target='_blank' rel='noopener'>
              <Image
                src='/rmlogov2.png'
                alt="Rin Meng's website"
                width={44}
                height={44}
                className='size-11 rounded bg-black object-contain p-1'
              />
            </Link>
            <Link href='https://nostew.me' target='_blank' rel='noopener'>
              <Image
                src='https://raw.githubusercontent.com/noahstew/personal-website-3.0/master/public/favicon.png'
                alt="Noah Stewart's website"
                width={44}
                height={44}
                className='size-11 rounded object-cover'
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
