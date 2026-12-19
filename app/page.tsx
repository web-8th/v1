import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { CtaButton } from '@/components/CtaButton';
import {
  DopplerField,
  DopplerHeadline,
  DopplerRings,
  PassingHeading,
} from '@/components/doppler';
import { EighthMark } from '@/components/EighthMark';
import { ProjectFeature } from '@/components/ProjectFeature';
import { Reveal } from '@/components/Reveal';
import { Text } from '@/components/Text';
import { projects } from '@/data/projects';
import { cn } from '@/lib/utils';
import { getDelayClass } from '@/utils/animations';

export const metadata: Metadata = {
  title: {
    absolute: 'Web8th | Websites and Web Tools in Kelowna & Regina',
  },
  description:
    'Web8th is a two-person studio in Kelowna, BC and Regina, SK. We build websites that do real work for your business: blogs, bookings, client portals, admin dashboards, and integrations with the tools you already use.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Web8th | Websites and Web Tools in Kelowna & Regina',
    description:
      'Web8th is a two-person studio in Kelowna, BC and Regina, SK. We build websites that do real work for your business: blogs, bookings, client portals, admin dashboards, and integrations with the tools you already use.',
    url: '/',
  },
};

const whatWeBuild = [
  {
    title: 'Business websites',
    description: 'Fast, custom-designed sites with SEO built in from day one.',
  },
  {
    title: 'Content you control',
    description:
      'Blogs, galleries, and editable pages you can update yourself without calling us.',
  },
  {
    title: 'Forms and bookings',
    description:
      'Quote requests, appointment booking, and signups that land straight in your inbox or system.',
  },
  {
    title: 'Internal tools',
    description:
      'Admin panels, client portals, and invoicing tools that replace spreadsheets and paperwork.',
  },
  {
    title: 'Integrations',
    description:
      'Connect your site to the tools you already use, like payments, email, or scheduling.',
  },
];

const howWeWork = [
  {
    title: 'One quote. One job.',
    description:
      'Tell us what you need. We scope it, give you one flat quote, and build it.',
  },
  {
    title: 'If something breaks, we fix it',
    description:
      'Bugs in anything we built are on us, and so are small tweaks like text or image swaps. Bigger changes get their own flat quote.',
  },
  {
    title: 'Optional care plan',
    description:
      'Want us to keep it running? We handle hosting, security updates, backups, and monitoring.',
  },
];

const differentiators = [
  {
    title: 'Built around your business',
    description:
      'We learn how you work first, then build the site and tools to match. No templates.',
  },
  {
    title: 'Grows with you',
    description:
      'Start with a simple site and add a blog, booking, or admin tools later without starting over.',
  },
  {
    title: 'Direct access to us',
    description:
      'You talk to the people writing the code. No account managers and no handoffs.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className='relative flex min-h-svh flex-col overflow-hidden'>
        <DopplerField
          followPointer
          sources={[<EighthMark key='8th' className='w-9 translate-x-0.5' />]}
        />
        <div
          className='page-x relative flex flex-1 flex-col justify-end pt-[44svh] pb-10
            lg:justify-center lg:pt-24'
        >
          <DopplerHeadline
            lines={['Your', 'work,', 'visible.']}
            className='w-fit text-[clamp(3rem,18.5vw,8.5rem)] leading-[0.86]'
          />
          <Text
            size='lg'
            className={cn('fade-in-from-bottom mt-6 max-w-lg', getDelayClass(3))}
          >
            We&apos;re two developers in Kelowna and Regina. We build websites, booking
            systems, and internal tools around how your business runs.
          </Text>
          <div
            className={cn(
              'fade-in-from-bottom mt-8 flex flex-wrap gap-3',
              getDelayClass(4)
            )}
          >
            <CtaButton href='/contact'>Get a free quote</CtaButton>
            <CtaButton href='/portfolio' variant='outline'>
              See our work
            </CtaButton>
          </div>
        </div>
      </section>

      <section className='border-t'>
        <div className='page-x py-20 lg:py-28'>
          <PassingHeading lines={['What we build']} />
          <ul className='mt-10 border-t lg:mt-14'>
            {whatWeBuild.map((item) => (
              <li key={item.title} className='group border-b'>
                <Reveal
                  className='grid grid-cols-1 gap-x-8 gap-y-2 py-6 md:grid-cols-2
                    md:items-center lg:py-8'
                >
                  <h3
                    className='font-display text-2xl font-extrabold font-stretch-[75%]
                      transition-[font-stretch] duration-500
                      group-hover:font-stretch-[118%] lg:text-4xl'
                  >
                    {item.title}
                  </h3>
                  <Text variant='muted' className='max-w-lg'>
                    {item.description}
                  </Text>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className='page-x pb-20 lg:pb-28'>
        <PassingHeading lines={['Recent builds']} />
        <div className='mt-10 space-y-16 lg:mt-14 lg:space-y-28'>
          {projects.slice(0, 2).map((project, index) => (
            <ProjectFeature key={project.url} project={project} flip={index % 2 === 1} />
          ))}
        </div>
        <CtaButton href='/portfolio' variant='outline' className='mt-14'>
          See all {projects.length} projects <ArrowRight />
        </CtaButton>
      </section>

      <section className='inverted relative overflow-hidden'>
        <DopplerRings
          from={1.1}
          to={-1.1}
          className='pointer-events-none absolute top-32 -right-6 w-52 md:-top-40
            md:-right-32 md:w-128 lg:-top-68 lg:-right-24 lg:w-160'
        />
        <div className='page-x relative py-20 lg:py-32'>
          <PassingHeading lines={['How we work']} />
          <div className='mt-56 grid grid-cols-1 gap-10 md:grid-cols-3'>
            {howWeWork.map((item, index) => (
              <Reveal key={item.title} index={index}>
                <h3 className='font-display text-xl font-bold lg:text-2xl'>
                  {item.title}
                </h3>
                <p className='mt-3 max-w-sm opacity-75'>{item.description}</p>
              </Reveal>
            ))}
          </div>
          <CtaButton
            href='/services'
            className='mt-12 bg-neutral-50 text-neutral-950 hover:bg-neutral-200
              dark:bg-neutral-950 dark:text-neutral-50 dark:hover:bg-neutral-800'
          >
            How we quote
          </CtaButton>
        </div>
      </section>

      <section
        className='page-x grid grid-cols-1 items-center gap-14 py-20 lg:grid-cols-2
          lg:gap-20 lg:py-32'
      >
        <div>
          <PassingHeading lines={['Two people,', 'not an agency']} />
          <dl className='mt-10 space-y-8'>
            {differentiators.map((item, index) => (
              <Reveal key={item.title} index={index}>
                <dt className='font-display text-xl font-bold'>{item.title}</dt>
                <dd className='text-muted-foreground mt-1 max-w-md'>
                  {item.description}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <DopplerRings count={9} inner={120} className='mx-auto w-full max-w-xl'>
          <Image
            src='/okanagan.jpg'
            alt='Okanagan Lake at sunset, with a blue and orange sky'
            width={1200}
            height={750}
            sizes='(min-width: 1024px) 640px, 100vw'
            className='size-full object-cover'
          />
        </DopplerRings>
      </section>

      <section className='border-t'>
        <div className='page-x py-20 lg:py-28'>
          <PassingHeading
            lines={['Tell us what', 'your business', 'needs']}
            className='text-[2rem] sm:text-6xl lg:text-8xl'
          />
          <Reveal className='mt-8 max-w-xl'>
            <Text size='lg'>
              A new site, or a tool to fix a workflow that&apos;s slowing you down.
              We&apos;ll scope it and send one flat quote.
            </Text>
            <CtaButton href='/contact' className='mt-8'>
              Get a free quote
            </CtaButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
