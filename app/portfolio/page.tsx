import { CtaButton } from '@/components/CtaButton';
import { PassingHeading } from '@/components/doppler';
import { PageTitle } from '@/components/PageTitle';
import { ProjectFeature } from '@/components/ProjectFeature';
import { projects } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/portfolio',
  title: 'Web Design Portfolio | Web8th',
  description:
    "Websites built by Web8th for local businesses and groups, including Don's Fences & Services, Tseng Photo, InspirED Sask, and KDT at UBC Okanagan.",
});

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
