import type { Metadata } from 'next';
import { Archivo, Geist } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { MotionProvider } from '@/components/motion-provider';
import { AuthProvider } from '@/contexts/AuthContext';
import { ToastProvider } from '@/contexts/ToastContext';
import { Toaster } from '@/components/ui/sonner';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

// The width axis (62% to 125%) is what lets headings compress and stretch.
const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  axes: ['wdth'],
  // Headlines animate on load, so a swap from the fallback font would show as a jump.
  display: 'block',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://web8th.ca'),
  title: {
    template: '%s | Web8th',
    default: 'Web8th | Websites and Web Tools in Kelowna & Regina',
  },
  description:
    'Web8th is a two-person studio in Kelowna, BC and Regina, SK. We build websites that do real work for your business: blogs, bookings, client portals, admin dashboards, and integrations with the tools you already use.',
  openGraph: {
    type: 'website',
    siteName: 'Web8th',
    locale: 'en_CA',
    images: [{ url: '/icons/logo_black_bg_png_padded.png', alt: 'Web8th logo' }],
  },
  icons: {
    icon: [
      { url: '/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/icons/favicon-32x32.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Web8th',
  alternateName: ['Web 8th', 'Web8', 'Web-8th'],
  url: 'https://web8th.ca',
  description:
    'Web8th is a two-person web design studio serving local businesses in Kelowna, BC and Regina, SK.',
  logo: 'https://web8th.ca/icons/logo_black_bg_png_padded.png',
  areaServed: [
    {
      '@type': 'City',
      name: 'Kelowna',
      containedInPlace: { '@type': 'State', name: 'British Columbia' },
    },
    {
      '@type': 'City',
      name: 'Regina',
      containedInPlace: { '@type': 'State', name: 'Saskatchewan' },
    },
  ],
  founder: [
    { '@type': 'Person', name: 'Rin Meng', jobTitle: 'Co-founder & Developer' },
    { '@type': 'Person', name: 'Noah Stewart', jobTitle: 'Co-founder & Developer' },
  ],
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 2 },
  serviceType: ['Web Design', 'Web Development', 'SEO', 'Custom CMS'],
  sameAs: ['https://www.linkedin.com/in/rinmeng/', 'https://www.linkedin.com/in/nostew/'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' data-scroll-behavior='smooth' suppressHydrationWarning>
      <body className={`${geistSans.variable} ${archivo.variable} antialiased`}>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AuthProvider>
          <ThemeProvider attribute='class' defaultTheme='system' enableSystem>
            <MotionProvider>
              <ToastProvider>
                <Navbar />
                <main>{children}</main>
                <Footer />
                <Toaster />
                <Analytics />
              </ToastProvider>
            </MotionProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
