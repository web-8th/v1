import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/contact',
  title: 'Contact Us for a Free Quote | Web8th',
  description:
    'Tell us about your website or web tool project. We reply with a clear next step and a free quote, with no commitment.',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
