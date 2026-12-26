import './globals.css';
import type { Metadata } from 'next';
import { Roboto, Roboto_Condensed } from 'next/font/google';
import { SiteHeader } from '@/components/site-header';
import { siteConfig } from '@/config/site';
import { TailwindIndicator } from '@/components/tailwind-indicator';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Link from 'next/link';

const roboto = Roboto({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-roboto' });
const robotoCondensed = Roboto_Condensed({
  subsets: ['latin'],
  weight: ['800'],
  variable: '--font-roboto-condensed',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ufccalendar.tech'),
  title: 'UFC Calendar - Every UFC card, one click away',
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
    <html lang="en" className={`dark ${roboto.variable} ${robotoCondensed.variable}`}>
      <body className="font-sans">
        <SiteHeader />
        {children}
        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-start md:justify-between">
            <p>
              © {new Date().getFullYear()} Castleridge Labs
              <br />
              Not affiliated with the UFC.
            </p>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
              {footerLinks.map(({ title, href }) => (
                <Link key={href} href={href} className="transition-colors hover:text-foreground">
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
