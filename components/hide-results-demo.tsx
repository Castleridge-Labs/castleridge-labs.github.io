'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

/** Two screenshots of the extension. The switch works like the one in the popup. */
export function HideResultsDemo() {
  const [hidden, setHidden] = useState(true);
  const toggle = () => setHidden(value => !value);

  return (
    <div className="mx-auto w-full max-w-[600px]">
      <div className="relative overflow-hidden rounded-md">
        <Image
          src="/product/card-hidden.png"
          alt="The extension showing the UFC 300 main card with results hidden. No fight shows a winner."
          width={1200}
          height={1200}
          priority
          sizes="(max-width: 640px) 100vw, 600px"
          aria-hidden={!hidden}
        />
        <Image
          src="/product/card-results.png"
          alt="The same card with results showing. Pereira won by knockout in round 1, Zhang by decision, Holloway by knockout at 4:59 of round 5, and Tsarukyan by split decision."
          width={1200}
          height={1200}
          priority
          sizes="(max-width: 640px) 100vw, 600px"
          aria-hidden={hidden}
          className={cn('absolute inset-0 transition-opacity duration-200', hidden && 'opacity-0')}
        />
        {/* The switch inside the picture works too. Keyboards and screen readers use the one below. */}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={toggle}
          className="absolute bottom-0 left-[37%] h-[8%] w-[23%]"
        />
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p id="demo-hint" className="text-sm text-muted-foreground">
          UFC 300, as the extension shows it. {hidden ? 'Want to know who won?' : 'Spoiled.'}
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={hidden}
          aria-describedby="demo-hint"
          onClick={toggle}
          className="flex min-h-[44px] shrink-0 items-center gap-3 text-sm font-bold"
        >
          Hide results
          <span
            className={cn(
              'flex h-6 w-11 items-center rounded-full p-0.5 transition-colors',
              hidden ? 'bg-primary' : 'bg-[#4a4a4a]',
            )}
          >
            <span
              className={cn(
                'h-5 w-5 rounded-full bg-white transition-transform',
                hidden && 'translate-x-5',
              )}
            />
          </span>
        </button>
      </div>
    </div>
  );
}
