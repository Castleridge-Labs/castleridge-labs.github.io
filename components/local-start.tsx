'use client';

import { useEffect, useState } from 'react';

// UFC 300's main card started at 10 PM Eastern on April 13, 2024.
const MAIN_CARD = new Date('2024-04-14T02:00:00Z');

/** When the UFC 300 main card started for the visitor. Only their browser knows the time zone. */
export function LocalStart() {
  const [local, setLocal] = useState('');
  useEffect(
    () => setLocal(MAIN_CARD.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })),
    [],
  );

  return local ? <> Where you are, it was {local}.</> : null;
}
