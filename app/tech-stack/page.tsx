import Image from 'next/image';

import { PageTitle } from '@/components/PageTitle';
import { Reveal } from '@/components/Reveal';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/tech-stack',
  title: 'Tech Stack | Web8th',
  description:
    'The tools Web8th uses to build websites and web apps, including Next.js, React, TypeScript, Tailwind CSS, and Supabase.',
});

const techStack = [
  {
    name: 'Next.js',
    description: 'React framework for production',
    icon: '/icons/nextjs.svg',
    category: 'Framework',
    url: 'https://nextjs.org',
  },
  {
    name: 'React',
    description: 'UI library for building interfaces',
    icon: '/icons/react.svg',
    category: 'Library',
    url: 'https://react.dev',
  },
  {
    name: 'TypeScript',
    description: 'Typed JavaScript at scale',
    icon: '/icons/typescript.svg',
    category: 'Language',
    url: 'https://www.typescriptlang.org',
  },
  {
    name: 'Tailwind CSS',
    description: 'Utility-first CSS framework',
    icon: '/icons/tailwind.svg',
    category: 'Styling',
    url: 'https://tailwindcss.com',
  },
  {
    name: 'Shadcn UI',
    description: 'Re-usable component library',
    icon: '/icons/shadcn.svg',
    category: 'Components',
    url: 'https://ui.shadcn.com',
  },
  {
    name: 'Supabase',
    description: 'Open source Firebase alternative',
    icon: '/icons/supabase.svg',
    category: 'Backend',
    url: 'https://supabase.com',
  },
  {
    name: 'PostgreSQL',
    description: 'Advanced open source database',
    icon: '/icons/postgres.svg',
    category: 'Database',
    url: 'https://www.postgresql.org',
  },
  {
    name: 'ESLint',
    description: 'Pluggable linting utility',
    icon: '/icons/eslint.svg',
    category: 'Code Quality',
    url: 'https://eslint.org',
  },
  {
    name: 'Prettier',
    description: 'Opinionated code formatter',
    icon: '/icons/prettier.svg',
    category: 'Code Quality',
    url: 'https://prettier.io',
  },
];

export default function TechStack() {
  return (
    <>
      <PageTitle lines={['What we', 'build with']}>
        The same set of tools on every project, so we know them well.
      </PageTitle>
      <ul
        className='page-x grid grid-cols-1 gap-x-8 py-12 sm:grid-cols-2 lg:grid-cols-3
          lg:py-20'
      >
        {techStack.map((tech, index) => (
          <li key={tech.name} className='border-b'>
            <Reveal index={index % 3}>
              <a
                className='group flex items-center gap-5 py-6'
                href={tech.url}
                target='_blank'
                rel='noopener noreferrer'
              >
                <Image
                  src={tech.icon}
                  alt=''
                  width={48}
                  height={48}
                  className='size-12 shrink-0 object-contain dark:invert'
                />
                <span>
                  <span
                    className='font-display block text-xl font-bold underline-offset-4
                      group-hover:underline'
                  >
                    {tech.name}
                  </span>
                  <span className='text-muted-foreground'>{tech.description}</span>
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
