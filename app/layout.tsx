import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { SiteHeader } from '@/components/site-header';
import { siteConfig } from '@/config/site';
import { TailwindIndicator } from '@/components/tailwind-indicator';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Link from 'next/link';

const roboto = localFont({
  src: './fonts/roboto-flex-latin.woff2',
  weight: '100 1000',
  variable: '--font-roboto',
});

// Anybody runs from very narrow to very wide, which the poster lines need.
const poster = localFont({
  src: './fonts/anybody-latin.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '50% 150%' }],
  variable: '--font-poster',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ufccalendar.tech'),
  title: 'UFC Calendar - Who’s fighting next?',
  description: siteConfig.description,
};

const footerLinks = [
  ...siteConfig.mainNav,
  { title: 'Privacy', href: '/privacy' },
  { title: 'Discord', href: siteConfig.links.discord },
  { title: 'Twitter', href: siteConfig.links.twitter },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${roboto.variable} ${poster.variable}`}>
      <body className="font-sans">
        <SiteHeader />
        {children}
        <footer className="bg-black text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 text-sm sm:px-6 md:flex-row md:items-start md:justify-between">
            <p>
              © {new Date().getFullYear()} Castleridge Labs
              <br />
              Not affiliated with the UFC.
            </p>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
              {footerLinks.map(({ title, href }) => (
                <Link key={href} href={href} className="underline-offset-4 hover:underline">
                  {title}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
        <TailwindIndicator />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
