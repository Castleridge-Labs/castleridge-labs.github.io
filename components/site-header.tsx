import Link from 'next/link';
import { Icons } from '@/components/icons';
import { siteConfig } from '@/config/site';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 font-bold">
          <Icons.logo />
          UFC Calendar
        </Link>
        <nav aria-label="Main" className="flex items-center gap-6 text-sm">
          {siteConfig.mainNav.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              {item.title}
            </Link>
          ))}
          <a
            href={siteConfig.links.chrome}
            className="rounded-md bg-foreground px-4 py-2 font-bold text-background transition-colors hover:bg-white"
          >
            Add to Chrome
          </a>
        </nav>
      </div>
    </header>
  );
}
