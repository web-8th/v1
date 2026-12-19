import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About Rin Meng and Noah Stewart | Web8th',
  description:
    'Meet Rin Meng and Noah Stewart, the two developers behind Web8th, building custom websites and web tools from Kelowna, BC and Regina, SK.',
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
