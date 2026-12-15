import type { Metadata, Viewport } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SchemaMarkup from '../components/SchemaMarkup';
import { site } from '../lib/site';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });

const title = `${site.fullName} | Admissions Open ${site.academicYear}`;
const description = `${site.fullName} — ${site.group.name}'s ${site.group.venture} school, opening in ${site.location} for ${site.academicYear}. KG 1 to Grade 10 — view the fee structure and enquire about admissions today.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.fullName}` },
  description,
  applicationName: site.fullName,
  keywords: [
    'Woodlem Park School Ras Al Khaimah', 'school in Ras Al Khaimah', 'RAK school admissions', 'new school RAK',
    `${site.curriculum} school Ras Al Khaimah`, 'best school in RAK', 'Woodlem Education', 'Woodlem RAK', `school admissions ${site.academicYear}`,
  ],
  category: 'education',
  authors: [{ name: site.group.name, url: 'https://woodlemeducation.com' }],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: { type: 'website', url: '/', siteName: site.fullName, locale: 'en_AE', title, description },
  twitter: { card: 'summary_large_image', title, description },
  formatDetection: { telephone: false },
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
      </body>
    </html>
  );
}
