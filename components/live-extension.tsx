import { siteConfig } from '@/config/site';

/** The extension itself, running on live data. It lays itself out for whatever width it gets. */
export function LiveExtension() {
  return (
    <div className="relative mx-auto h-[600px] w-full max-w-[600px] overflow-hidden rounded-md bg-muted [color-scheme:dark]">
      {/* The frame covers this once the extension draws. */}
      <p className="absolute inset-0 flex items-center justify-center text-white">
        Loading the next card…
      </p>
      <iframe
        src={siteConfig.links.webApp}
        title="UFC Calendar, live"
        sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms"
        className="relative h-full w-full border-0"
      />
    </div>
  );
}
