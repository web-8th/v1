import type { Metadata } from 'next';

import { CtaButton } from '@/components/CtaButton';
import { PassingHeading } from '@/components/doppler';
import { PageTitle } from '@/components/PageTitle';
import { ProjectFeature } from '@/components/ProjectFeature';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    "A selection of custom websites built by Web8th for local businesses and individuals, including Don's Fences & Services, Tseng Photo, InspirED Sask, and KDT at UBC Okanagan.",
  alternates: { canonical: '/portfolio' },
  openGraph: {
    title: 'Portfolio | Web8th',
    description:
      "A selection of custom websites built by Web8th for local businesses and individuals, including Don's Fences & Services, Tseng Photo, InspirED Sask, and KDT at UBC Okanagan.",
    url: '/portfolio',
  },
};
export default function PortfolioPage() {
  return (
    <>
      <PageTitle lines={['Sites that', 'do real', 'work']}>
        Websites and tools we&apos;ve built for local businesses, artists, and clubs.
      </PageTitle>
      <div className='page-x space-y-20 py-16 lg:space-y-32 lg:py-28'>
        {projects.map((project, index) => (
          <ProjectFeature
            key={project.url}
            project={project}
            flip={index % 2 === 1}
            full
          />
        ))}
      </div>
      <section className='border-t'>
        <div className='page-x py-20 lg:py-28'>
          <PassingHeading lines={['Yours could', 'be next']} />
          <CtaButton href='/contact' className='mt-8'>
            Get a free quote
          </CtaButton>
        </div>
      </section>
    </>
  );
}
