import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/data';
import Providers from '@/components/Providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: ['Umar Sadiq', 'Flutter Developer', 'Mobile App Developer', 'Dart', 'Firebase', 'Supabase', 'Node.js', 'Next.js', 'Islamabad', 'Pakistan', 'Bull Fitness'],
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

export const viewport: Viewport = { themeColor: '#07080f', colorScheme: 'dark' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.title,
  url: site.url,
  address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'Node.js', 'Next.js'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans">
        <div className="page-loader pointer-events-none fixed inset-0 z-[100] flex animate-loader items-center justify-center bg-bg" aria-hidden>
          <div className="h-[3px] w-40 overflow-hidden rounded bg-white/10">
            <div className="h-full origin-left animate-bar bg-gradient-to-r from-brand-blue to-brand-purple" />
          </div>
        </div>
        <Providers>{children}</Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
