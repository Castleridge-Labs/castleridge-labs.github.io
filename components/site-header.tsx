import Link from 'next/link';
import { Icons } from '@/components/icons';
import { siteConfig } from '@/config/site';

export function SiteHeader() {
  return (
    <header className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
      <Link href="/" className="flex items-center gap-3 font-bold">
        <Icons.logo />
        UFC Calendar
      </Link>
      <nav aria-label="Main" className="flex items-center gap-6">
        {siteConfig.mainNav.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className="hidden underline-offset-4 hover:underline sm:block"
          >
            {item.title}
          </Link>
        ))}
      </nav>
    </header>
  );
}
