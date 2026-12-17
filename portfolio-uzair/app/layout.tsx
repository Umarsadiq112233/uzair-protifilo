import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/data';
import Providers from '@/components/Providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}, Product Research, Listing SEO & PPC`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: ['Muhammad Uzair', 'Amazon FBA', 'Amazon Product Research', 'Listing SEO', 'Amazon PPC', 'China Sourcing', 'A+ Content', 'Amazon Consultant', 'Peshawar', 'Pakistan'],
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: `${site.name} Portfolio`,
    title: `${site.name} | ${site.title}`,
    description: site.description,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: `${site.name} | ${site.title}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#08070a', colorScheme: 'dark' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.headline,
  url: site.url,
  address: { '@type': 'PostalAddress', addressLocality: 'Peshawar', addressRegion: 'Khyber Pakhtunkhwa', addressCountry: 'PK' },
  sameAs: [site.linkedin],
  knowsAbout: ['Amazon FBA', 'Product Research', 'Amazon SEO', 'PPC', 'Product Sourcing'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans">
        <div className="page-loader pointer-events-none fixed inset-0 z-[100] flex animate-loader items-center justify-center bg-bg" aria-hidden>
          <div className="h-[3px] w-40 overflow-hidden rounded bg-white/10">
            <div className="h-full origin-left animate-bar bg-gradient-to-r from-brand-amber to-brand-orange" />
          </div>
        </div>
        <Providers>{children}</Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
