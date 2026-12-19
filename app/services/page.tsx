import { Check, Plus } from 'lucide-react';

import { CtaButton } from '@/components/CtaButton';
import { PassingHeading, RingGlyph } from '@/components/doppler';
import { NonProfitFireworks } from '@/components/NonProfitFireworks';
import { PageTitle } from '@/components/PageTitle';
import { Reveal } from '@/components/Reveal';
import { Text } from '@/components/Text';

const pageTypes = [
  {
    name: 'Static page',
    description:
      'No major functionality. Best for advertising pages, team pages, and simple landing pages.',
    examples: 'About, team, landing page',
    rings: 1,
  },
  {
    name: 'Functional page',
    description:
      'A page that does something, like a contact form, newsletter signup, or booking request.',
    examples: 'Contact form, booking request, quote request',
    rings: 3,
  },
  {
    name: 'Custom feature or tool',
    description:
      'Built-in functionality your business runs on, connected to the tools you already have.',
    examples: 'Blog, admin dashboard, client portal, integrations',
    rings: 6,
  },
];

const fixesCovered = [
  'Bugs in anything we built',
  'Small tweaks like text or image swaps',
  'Anything not working the way we quoted it',
];

const fixesQuoted = [
  'New pages or features',
  'Redesigns or larger batches of changes',
  'Changes to what the site or tool does',
];

const carePlan = [
  'Hosting, domain, and SSL renewals',
  'Security and dependency updates',
  'Backups and uptime monitoring',
];

const guaranteedServices = [
  {
    title: 'Domain & hosting setup',
    description:
      'We handle everything from picking the right domain name for your business to configuring hosting and deploying your site. You never have to touch a control panel.',
  },
  {
    title: 'Google Business Profile setup',
    description:
      'Setup or cleanup support so your business appears clearly in local search.',
  },
  {
    title: 'Design & structure consulting',
    description:
      'Not sure what your site needs? We bring 4+ years of web design experience to help you decide on layout, structure, and what will actually work for your audience.',
  },
  {
    title: 'Domain name guidance',
    description:
      'We help you find a domain that fits your brand and budget, clear, memorable, and priced fairly. No upsells, just honest recommendations.',
  },
  {
    title: 'Photography referrals',
    description:
      "We'll connect you with trusted local photographers when you need shots for your site. Photographer fees apply, we just make the introduction.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageTitle
        lines={['From a simple', 'site to the', 'tools you', 'run on']}
        action={<CtaButton href='#pricing'>How we quote</CtaButton>}
      >
        We price by what each page needs to do, from a simple landing page up to a full
        admin dashboard, and fix what we build if it breaks.
      </PageTitle>

      <section id='pricing' className='page-x scroll-mt-16 py-20 lg:py-28'>
        <PassingHeading lines={['How we quote', 'pages']} />
        <Reveal className='mt-5 max-w-2xl'>
          <Text size='lg'>
            A website is usually a mix of page types. We price each page by the work it
            needs, then give you one flat quote for the whole job.
          </Text>
        </Reveal>
        <div className='mt-12 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8'>
          {pageTypes.map((type, index) => (
            <Reveal key={type.name} index={index}>
              <RingGlyph count={type.rings} />
              <h3 className='font-display mt-5 text-xl font-bold lg:text-2xl'>
                {type.name}
              </h3>
              <Text variant='muted' className='mt-2 max-w-sm'>
                {type.description}
              </Text>
              <Text size='sm' className='mt-3'>
                {type.examples}
              </Text>
            </Reveal>
          ))}
        </div>
      </section>

      <section className='inverted'>
        <div className='page-x py-20 lg:py-28'>
          <PassingHeading lines={['One quote.', 'One job.']} />
          <div className='mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16'>
            <Reveal>
              <h3 className='font-display text-xl font-bold lg:text-2xl'>
                If something breaks, we fix it
              </h3>
              <p className='mt-1 opacity-75'>Free, on every job</p>
              <ul className='mt-5 space-y-3'>
                {fixesCovered.map((item) => (
                  <li key={item} className='flex gap-3'>
                    <Check className='text-approach mt-0.5 size-5 shrink-0' />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal index={1}>
              <h3 className='font-display text-xl font-bold lg:text-2xl'>
                Bigger changes get a new quote
              </h3>
              <p className='mt-1 opacity-75'>Flat fee, same as the first job</p>
              <ul className='mt-5 space-y-3'>
                {fixesQuoted.map((item) => (
                  <li key={item} className='flex gap-3'>
                    <Plus className='text-recede mt-0.5 size-5 shrink-0' />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <p className='mt-12 max-w-2xl text-sm opacity-75'>
            Free fixes cover what we built. Issues caused by outside edits, third-party
            services, or hosting we don&apos;t manage are quoted separately. Full terms
            are in your project agreement.
          </p>
        </div>
      </section>

      <section className='page-x grid grid-cols-1 gap-10 py-20 lg:grid-cols-2 lg:py-28'>
        <div>
          <PassingHeading lines={['Optional', 'care plan']} />
          <Text className='mt-5 font-medium'>Billed monthly. Cancel anytime.</Text>
        </div>
        <Reveal className='max-w-xl'>
          <Text size='lg'>
            Want us to keep it running? We handle the upkeep. Content and feature work
            stay quoted jobs.
          </Text>
          <ul className='mt-6 space-y-3'>
            {carePlan.map((item) => (
              <li key={item} className='flex gap-3'>
                <Check className='mt-0.5 size-5 shrink-0' />
                {item}
              </li>
            ))}
          </ul>
          <CtaButton href='/contact' variant='outline' className='mt-8'>
            Ask about care
          </CtaButton>
        </Reveal>
      </section>

      <section className='border-t'>
        <div className='page-x py-20 lg:py-28'>
          <PassingHeading lines={['Included in', 'every project']} />
          <dl className='mt-10 border-t lg:mt-14'>
            {guaranteedServices.map((item) => (
              <div key={item.title} className='border-b'>
                <Reveal className='grid grid-cols-1 gap-x-8 gap-y-2 py-6 md:grid-cols-2'>
                  <dt className='font-display text-xl font-bold'>{item.title}</dt>
                  <dd className='text-muted-foreground max-w-xl'>{item.description}</dd>
                </Reveal>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className='relative overflow-hidden border-t'>
        <NonProfitFireworks />
        <div className='page-x relative py-20 lg:py-28'>
          <PassingHeading lines={['Free websites', 'for non-profits']} />
          <Reveal className='mt-5 max-w-xl'>
            <Text size='lg'>
              If you&apos;re doing good work in your community, we want to help you show
              it. We&apos;ll design, build, and set up SEO for your site at minimal charge
              (may include domain or other maintenance fees).
            </Text>
            <Text variant='muted' size='sm' className='mt-4'>
              Non-profit projects are completed on a best-effort basis.
            </Text>
            <CtaButton href='/contact' className='mt-8'>
              I&apos;m a non-profit
            </CtaButton>
          </Reveal>
        </div>
      </section>

      <section className='border-t'>
        <div className='page-x py-20 lg:py-28'>
          <PassingHeading lines={['Not sure what', 'you need?']} />
          <Reveal className='mt-5 max-w-xl'>
            <Text size='lg'>
              Tell us how your business runs today and we&apos;ll recommend the simplest
              thing that fixes it.
            </Text>
            <CtaButton href='/contact' className='mt-8'>
              Let&apos;s talk
            </CtaButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
