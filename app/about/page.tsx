import Image from 'next/image';

import { CtaButton } from '@/components/CtaButton';
import {
  DopplerField,
  DopplerHeadline,
  DopplerRings,
  PassingHeading,
} from '@/components/doppler';
import { Reveal } from '@/components/Reveal';
import { Text } from '@/components/Text';
import { cn } from '@/lib/utils';
import { getDelayClass } from '@/utils/animations';

const founders = [
  {
    name: 'Rin Meng',
    initials: 'RM',
    photo: '/rin.jpg',
    role: 'Co-founder and developer',
    city: 'Kelowna, BC',
    bio: 'Rin focuses on frontend design and CMS setup, turning rough ideas into clean, fast sites that local owners can actually manage themselves.',
  },
  {
    name: 'Noah Stewart',
    initials: 'NS',
    photo: '/noah.jpg',
    role: 'Co-founder and developer',
    city: 'Regina, SK',
    bio: 'Noah gravitates toward the backend, architecture, data flow, and the kind of complex problems most developers avoid. He makes sure what we build can scale.',
  },
];

const principles = [
  {
    title: 'Local first',
    description:
      'We understand how local businesses earn trust and we build with that in mind.',
  },
  {
    title: 'Clear communication',
    description:
      'You always know what is happening, what is next, and what decisions matter.',
  },
  {
    title: 'No lock-in contracts',
    description:
      'We scope based on what you need now, not on long agreements you do not want.',
  },
  {
    title: 'You own your site',
    description:
      'Once launched, your domain, site and its content stay in your hands. Copyright is yours, built by Web8th.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Two sources, one for each founder, giving off rings in step. */}
      <section className='relative flex min-h-svh flex-col overflow-hidden border-b'>
        <DopplerField
          sources={founders.map(({ initials }) => (
            <span key={initials} className='font-display text-xl font-black'>
              {initials}
            </span>
          ))}
        />
        <div
          className='page-x relative flex flex-1 flex-col justify-end pt-[46svh] pb-10
            lg:justify-center lg:pt-24'
        >
          <DopplerHeadline
            lines={['Born on the', 'same day.', 'Built for this.']}
            className='w-fit text-[clamp(1.75rem,9vw,5rem)] leading-[0.95]'
          />
          <Text
            size='lg'
            className={cn('fade-in-from-bottom mt-6 max-w-lg', getDelayClass(3))}
          >
            We&apos;re birthday twins who got into building websites for fun.
          </Text>
          <CtaButton
            href='#meet-the-team'
            className={cn('fade-in-from-bottom mt-8 w-fit', getDelayClass(4))}
          >
            Meet the team
          </CtaButton>
        </div>
      </section>

      <section className='page-x grid grid-cols-1 gap-8 py-20 lg:grid-cols-2 lg:py-28'>
        <PassingHeading lines={['How it', 'started']} />
        <Reveal className='max-w-xl space-y-5'>
          <Text size='lg'>
            One project became another. Before long, friends and local business owners
            were asking us to build for them too.
          </Text>
          <Text size='lg'>
            Instead of running as two separate freelancers, we brought every project under
            one shared name: Web8th. Our clients get both of us, and one place to find us.
          </Text>
        </Reveal>
      </section>

      <section id='meet-the-team' className='scroll-mt-16 overflow-hidden border-t'>
        <div className='page-x py-20 lg:py-28'>
          <PassingHeading lines={['Meet the team']} />
          <div className='mt-10 grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-10'>
            {founders.map((founder, index) => (
              <div key={founder.name}>
                {/* The two ring sets lean toward each other. */}
                <DopplerRings
                  count={9}
                  inner={120}
                  from={index === 0 ? -0.2 : 0.2}
                  to={index === 0 ? -1.1 : 1.1}
                  className='w-full max-w-md'
                >
                  <Image
                    src={founder.photo}
                    alt={founder.name}
                    width={800}
                    height={800}
                    sizes='320px'
                    className='size-full object-cover'
                  />
                </DopplerRings>
                <Reveal className='mt-8'>
                  <h3 className='font-display text-2xl font-extrabold lg:text-3xl'>
                    {founder.name}
                  </h3>
                  <Text className='mt-1'>
                    {founder.role} in {founder.city}
                  </Text>
                  <Text variant='muted' className='mt-3 max-w-md'>
                    {founder.bio}
                  </Text>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='inverted'>
        <div className='page-x py-20 lg:py-28'>
          <PassingHeading lines={['Our approach']} />
          <dl className='mt-10 grid grid-cols-1 gap-x-16 gap-y-10 sm:grid-cols-2 lg:mt-14'>
            {principles.map((item, index) => (
              <Reveal key={item.title} index={index}>
                <dt className='font-display text-xl font-bold lg:text-2xl'>
                  {item.title}
                </dt>
                <dd className='mt-2 max-w-md opacity-75'>{item.description}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
