import { siteConfig } from '@/config/site';

export function InstallButtons() {
  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <a
          href={siteConfig.links.chrome}
          className="inline-flex h-14 items-center rounded-md bg-primary px-7 text-lg font-bold text-primary-foreground transition-colors hover:bg-[#d20a0a]"
        >
          Add to Chrome
        </a>
        <a
          href={siteConfig.links.edge}
          className="inline-flex h-14 items-center rounded-md border border-[#4a4a4a] px-7 text-lg font-bold transition-colors hover:border-foreground"
        >
          Add to Edge
        </a>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        For Chrome and Edge on a computer. No account needed.
      </p>
    </div>
  );
}
