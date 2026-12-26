import Image from 'next/image';
import Link from 'next/link';
import { HideResultsDemo } from '@/components/hide-results-demo';
import { InstallButtons } from '@/components/install-buttons';
import { StartTimes } from '@/components/start-times';
import { siteConfig } from '@/config/site';

interface StageProps {
  title: string;
  intro: string;
  points: [string, string][];
  image: { src: string; alt: string; width: number; height: number };
  children?: React.ReactNode;
}

const Stage = ({ title, intro, points, image, children }: StageProps) => (
  <section className="border-t border-border">
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <div>
        <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h2>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">{intro}</p>
        <dl className="mt-10 max-w-md space-y-6">
          {points.map(([term, detail]) => (
            <div key={term}>
              <dt className="font-bold">{term}</dt>
              <dd className="mt-1 text-muted-foreground">{detail}</dd>
            </div>
          ))}
        </dl>
        {children && <div className="mt-10">{children}</div>}
      </div>
      <Image
        {...image}
        alt={image.alt}
        sizes="(max-width: 640px) 100vw, 540px"
        className="mx-auto h-auto w-full rounded-md lg:sticky lg:top-24 lg:self-start"
        style={{ maxWidth: image.width / 2 }}
      />
    </div>
  </section>
);

const questions: [string, React.ReactNode][] = [
  [
    'Is it free?',
    'Yes. Everything on this page is free, and you don’t need an account or an email address.',
  ],
  ['Does it work on my phone?', 'No. It’s an extension for Chrome and Edge on a computer.'],
  [
    'Is the Edge version the same?',
    'Not yet. Microsoft’s store has an older version, without fighter follows, card reminders or the LIVE marker. To get the current one in Edge, install it from the Chrome Web Store.',
  ],
  [
    'Can I keep it open during a card?',
    'Yes. Open it in the browser’s side panel and it stays next to whatever you’re watching.',
  ],
  [
    'What do you collect?',
    <>
      A random ID, plus the fights, picks and fighters you save with it. The extension doesn’t read
      the pages you visit. The{' '}
      <Link href="/privacy" className="text-foreground underline underline-offset-4">
        privacy policy
      </Link>{' '}
      has the details.
    </>,
  ],
  [
    'Is this an official UFC product?',
    'No. It’s made by fans at Castleridge Labs and isn’t affiliated with the UFC.',
  ],
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-20">
        <div>
          <h1 className="font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl xl:text-7xl">
            Every UFC card, one click away
          </h1>
          <p className="mb-8 mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            UFC Calendar is a free browser extension. See who’s fighting and when it starts where
            you live, follow results live, or hide them until you’ve watched.
          </p>
          <InstallButtons />
          <p className="mt-8 text-sm">
            <a
              href={siteConfig.links.chrome}
              className="underline decoration-[#4a4a4a] underline-offset-4 transition-colors hover:decoration-foreground"
            >
              Rated 5.0 in the Chrome Web Store, from 24 ratings
            </a>
          </p>
        </div>
        <HideResultsDemo />
      </section>

      <Stage
        title="Before the card"
        intro="Know when to sit down, and who to watch for."
        points={[
          ['Tale of the tape', 'Age, height, reach, weight and stance for both fighters.'],
          ['Follow fighters', 'Keep a list of the fighters you never want to miss.'],
          ['Make your picks', 'Choose a winner for each fight before it starts.'],
          ['A reminder', 'A notification 30 minutes before the card begins.'],
        ]}
        image={{
          src: '/product/fight-before.png',
          alt: 'Gaethje against Holloway before the fight, with a pick for each fighter, a Follow button, and their age, height, reach, weight and stance side by side.',
          width: 884,
          height: 1164,
        }}
      >
        <StartTimes />
      </Stage>

      <Stage
        title="While it’s on"
        intro="Check the card without leaving what you’re doing."
        points={[
          ['Live results', 'Winners, methods and finish times appear as fights end.'],
          ['The fight in progress', 'LIVE marks who’s in the octagon right now.'],
          ['Up next', 'A notification when the next fight is close.'],
          ['Side panel', 'Keep the card open beside your stream or your work.'],
        ]}
        image={{
          src: '/product/card-live.png',
          alt: 'The UFC 300 main card partway through. Gaethje against Holloway is marked LIVE, and Tsarukyan’s split decision win over Oliveira is already in.',
          width: 1200,
          height: 1200,
        }}
      />

      <Stage
        title="After the final bell"
        intro="Catch up in a minute, or go in blind."
        points={[
          ['Fight stats', 'Knockdowns, significant strikes and takedowns for both fighters.'],
          ['Rate the fight', 'Give it a thumbs up or down, and see how other fans voted.'],
          ['No spoilers', 'Turn on Hide Results and nobody has won until you say so.'],
        ]}
        image={{
          src: '/product/fight-after.png',
          alt: 'Holloway’s knockout of Gaethje at 4:59 of round 5, with knockdowns 1 to 0 and significant strikes 181 to 103.',
          width: 884,
          height: 1212,
        }}
      />

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:py-28">
          <h2 className="font-display text-4xl font-extrabold leading-tight">Questions</h2>
          <dl className="space-y-8">
            {questions.map(([question, answer]) => (
              <div key={question}>
                <dt className="text-lg font-bold">{question}</dt>
                <dd className="mt-2 max-w-xl leading-relaxed text-muted-foreground">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <h2 className="mb-8 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Be ready for the next card
          </h2>
          <InstallButtons />
        </div>
      </section>
    </main>
  );
}
