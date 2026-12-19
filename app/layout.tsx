import type { Metadata, Viewport } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SchemaMarkup from '../components/SchemaMarkup';
import MetaPixel from '../components/MetaPixel';
import { googleSiteVerification, site } from '../lib/site';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });

const title = `Woodlem Park School | ${site.curriculum} School in Ras Al Khaimah – Admissions ${site.academicYear}`;
const description = `New ${site.curriculum} school in Ras Al Khaimah (RAK) by ${site.group.name}. Admissions open for ${site.academicYear}, KG 1 to Grade 8. See fees from AED 8,800 a year and apply online today.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.fullName}` },
  description,
  applicationName: site.fullName,
  keywords: [
    'Woodlem Park School Ras Al Khaimah', 'Woodlem Park School RAK', 'CBSE school in Ras Al Khaimah', 'CBSE school RAK',
    'Indian school in Ras Al Khaimah', 'school in Ras Al Khaimah', 'schools in RAK', 'new school in RAK', 'RAK school admissions',
    'school fees Ras Al Khaimah', 'KG admission Ras Al Khaimah', 'Woodlem Education', `school admissions ${site.academicYear}`,
  ],
  category: 'education',
  authors: [{ name: site.group.name, url: 'https://woodlemeducation.com' }],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: { type: 'website', url: '/', siteName: site.fullName, locale: 'en_AE', title, description },
  twitter: { card: 'summary_large_image', title, description },
  formatDetection: { telephone: false },
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
};

export const viewport: Viewport = { themeColor: '#16143c', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={outfit.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <SchemaMarkup />
      </head>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <MetaPixel />
      </body>
    </html>
  );
}
