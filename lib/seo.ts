import type { Metadata } from 'next';

/** The address the site is served from. web8th.com without www redirects here. */
export const SITE_URL = 'https://www.web8th.com';

/**
 * Search and link preview tags for one page. Next.js replaces the whole openGraph object
 * instead of merging it, so every page has to list the shared image and site name itself.
 */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'Web8th',
      locale: 'en_CA',
      url: path,
      title,
      description,
      images: [
        {
          // Raise the number when the image changes, or apps keep showing their saved copy.
          url: '/og.png?v=2',
          width: 1200,
          height: 630,
          alt: 'The Web8th logo mark, an 8th inside rings that shift from orange to blue',
        },
      ],
    },
    twitter: { card: 'summary_large_image' },
  };
}
