import type { Metadata } from 'next';
import { TextPage } from '@/components/text-page';

export const metadata: Metadata = {
  title: 'Releases - UFC Calendar',
  description: 'What changed in each version of UFC Calendar.',
};

const releases: { version: string; date?: string; changes: string[] }[] = [
  {
    version: '2.2.0',
    date: 'December 2026',
    changes: [
      'Follow fighters and keep a list of them in settings.',
      'Get a reminder 30 minutes before each card.',
      'See which fight is in progress, marked LIVE on the card.',
      'Pick a winner from the fight details.',
      'Search finds fighters on every part of the card.',
      'Draws and no contests show correctly.',
      'Fixes for dark mode and the side panel.',
    ],
  },
  {
    version: '2.1.5',
    date: 'December 2026',
    changes: ['Fixed votes and picks that could fail to load.'],
  },
  {
    version: '2.1.4',
    date: 'December 2026',
    changes: ['The popup opens faster and remembers the last card it showed.'],
  },
  {
    version: '1.1.1',
    changes: ['Fixed a bug where some time zones were not saved correctly.'],
  },
  {
    version: '1.1.0',
    changes: ['Added a setting to change the time zone.', 'No contests are handled properly.'],
  },
  {
    version: '1.0.0',
    changes: ['Bookmark the fights you look forward to.', 'Vote fights up or down once they end.'],
  },
  {
    version: '0.1.5',
    changes: ['Choose pounds or kilograms, and inches or centimeters.'],
  },
];

export default function ReleasesPage() {
  return (
    <TextPage title="Releases">
      {releases.map(({ version, date, changes }) => (
        <section key={version} className="border-t border-border pt-6">
          <h2 className="font-bold text-foreground">
            {version}
            {date && <span className="ml-3 font-normal text-muted-foreground">{date}</span>}
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-base">
            {changes.map(change => (
              <li key={change}>{change}</li>
            ))}
          </ul>
        </section>
      ))}
    </TextPage>
  );
}
