import { siteConfig } from '@/config/site';

const button =
  'inline-flex h-14 items-center justify-center rounded-md px-7 text-lg font-bold transition-colors';

export function InstallButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={siteConfig.links.chrome}
        className={`${button} bg-primary text-primary-foreground hover:bg-[#d20a0a]`}
      >
        Add to Chrome
      </a>
      <a href={siteConfig.links.edge} className={`${button} bg-black text-white hover:bg-[#333]`}>
        Add to Edge
      </a>
    </div>
  );
}
