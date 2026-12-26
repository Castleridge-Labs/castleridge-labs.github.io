'use client';

import { useState } from 'react';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

/** The extension itself, running on live data. It lays itself out for whatever width it gets. */
export function LiveExtension() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative mx-auto h-[600px] w-full max-w-[600px] overflow-hidden rounded-md bg-muted">
      {!loaded && (
        <p className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
          Loading the next card…
        </p>
      )}
      <iframe
        src={siteConfig.links.webApp}
        title="UFC Calendar, live"
        onLoad={() => setLoaded(true)}
        sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms"
        className={cn('relative h-full w-full border-0', !loaded && 'opacity-0')}
      />
    </div>
  );
}
