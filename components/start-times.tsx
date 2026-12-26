'use client';

import { useEffect, useState } from 'react';

// UFC 300's main card started at 10 PM Eastern on April 13, 2024.
const MAIN_CARD = new Date('2024-04-14T02:00:00Z');

const cities = [
  { name: 'Las Vegas', timeZone: 'America/Los_Angeles' },
  { name: 'London', timeZone: 'Europe/London' },
  { name: 'Sydney', timeZone: 'Australia/Sydney' },
];

const format = (timeZone?: string) =>
  new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    timeZone,
  }).format(MAIN_CARD);

export function StartTimes() {
  // Only the browser knows the visitor's time zone, so the server leaves it blank.
  const [local, setLocal] = useState('');
  useEffect(() => setLocal(format()), []);

  return (
    <table className="w-full max-w-md text-left tabular-nums">
      <caption className="pb-3 text-left text-sm text-muted-foreground">
        When the UFC 300 main card started
      </caption>
      <tbody className="border-t border-border">
        {cities.map(({ name, timeZone }) => (
          <tr key={name} className="border-b border-border text-muted-foreground">
            <th scope="row" className="py-2.5 font-normal">
              {name}
            </th>
            <td className="py-2.5 text-right">{format(timeZone)}</td>
          </tr>
        ))}
        <tr className="border-b border-border font-bold">
          <th scope="row" className="py-2.5">
            Where you are
          </th>
          <td className="py-2.5 text-right">{local || '\u00a0'}</td>
        </tr>
      </tbody>
    </table>
  );
}
