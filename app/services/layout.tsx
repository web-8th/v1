import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/services',
  title: 'Web Design Services & Pricing | Web8th',
  description:
    'Websites, blogs, booking systems, and internal tools. One quote per job, flat pricing, free bug fixes on what we build, and an optional care plan.',
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
