import Link from 'next/link';
import { InstallButtons } from '@/components/install-buttons';
import { LiveExtension } from '@/components/live-extension';
import { LocalStart } from '@/components/local-start';
import { siteConfig } from '@/config/site';

interface Bout {
  corners: [string, string];
  /** Letter height as a share of the row, and letter width. Picked by eye so the line fills it. */
  size: number;
  width: number;
  detail: React.ReactNode;
}

const mainEvent: Bout = {
  corners: ['You', 'spoilers'],
  size: 20.2,
  width: 50,
  detail:
    'Turn on Hide Results and finished fights keep the winner to themselves until you’ve watched. The switch is at the bottom of the extension. Go back to the last card and try it.',
};

const coMain: Bout = {
  corners: ['London', '3 AM'],
  size: 11.6,
  width: 90,
  detail: (
    <>
      Every card shows up in your time zone, so you can stop converting from Eastern. The UFC 300
      main card started at 3 in the morning in London.
      <LocalStart />
    </>
  ),
};

const undercard: Bout[] = [
  {
    corners: ['Your nap', 'the main card'],
    size: 11.9,
    width: 50,
    detail:
      'You get a notification 30 minutes before the card starts, and another when the next fight is close.',
  },
  {
    corners: ['Your pick', 'reality'],
    size: 11.9,
    width: 66,
    detail: 'Call every fight before it starts. Then come back and see how wrong you were.',
  },
  {
    corners: ['Orthodox', 'southpaw'],
    size: 11.9,
    width: 58,
    detail: 'Open a fight for the tale of the tape: age, height, reach, weight and stance.',
  },
  {
    corners: ['Work', 'the prelims'],
    size: 11.9,
    width: 65,
    detail:
      'Keep the card open in the side panel. Results come in as fights end, and LIVE marks the one that’s on.',
  },
  {
    corners: ['Your favorite', 'anyone'],
    size: 11.9,
    width: 55,
    detail: 'Follow the fighters you never want to miss and keep them in one list.',
  },
  {
    corners: ['Classic', 'snoozer'],
    size: 11.9,
    width: 71,
    detail: 'Rate a fight once it’s over, and see whether other fans agree with you.',
  },
];

const BoutLine = ({ corners, size, width, detail, big }: Bout & { big?: boolean }) => (
  <div className="[container-type:inline-size]">
    <h2 className="poster" style={{ fontSize: `${size}cqw`, fontStretch: `${width}%` }}>
      {corners[0]} <span className="normal-case">vs.</span> {corners[1]}
    </h2>
    <p className={big ? 'mt-5 max-w-2xl text-lg sm:mt-8 sm:text-xl' : 'mt-4 max-w-md text-lg'}>
      {detail}
    </p>
  </div>
);

const finePrint: [string, React.ReactNode][] = [
  ['What does it cost?', 'Nothing. There’s no account to make either.'],
  [
    'Does it work on a phone?',
    'Only on this page. The extension itself needs Chrome or Edge on a computer.',
  ],
  [
    'Is the Edge version the same?',
    'It’s behind for now: no following fighters, no card reminder, no LIVE marker. Edge can also install the Chrome version, which has all of it.',
  ],
  [
    'What do you know about me?',
    <>
      A random ID, plus the fights, picks and fighters you save. The extension doesn’t read the
      pages you visit. The rest is in the{' '}
      <Link href="/privacy" className="underline underline-offset-4">
        privacy policy
      </Link>
      .
    </>,
  ],
  [
    'Are you the UFC?',
    'No. We’re fans at Castleridge Labs, and the UFC has nothing to do with it.',
  ],
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-28">
        <div className="[container-type:inline-size]">
          <h1 className="poster pb-6 pt-4 text-[27cqw] [font-stretch:62%] lg:pb-8 lg:text-[15.3cqw] lg:[font-stretch:50%]">
            <span className="block lg:inline">Who’s</span>{' '}
            <span className="block lg:inline">fighting</span>{' '}
            <span className="block lg:inline">next?</span>
          </h1>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_600px_1fr] lg:gap-10">
          <p className="text-xl font-bold leading-snug lg:text-2xl lg:leading-snug">
            Look it up right here. This is the real extension with the real schedule, so tap a fight
            or flip to another card.
          </p>
          <LiveExtension />
          <div className="lg:self-end">
            <p className="mb-6 text-lg">
              UFC Calendar puts this behind a button in your browser. It’s free, and there’s nothing
              to sign up for.
            </p>
            <InstallButtons />
            <p className="mt-6">
              <a
                href={siteConfig.links.chrome}
                className="underline underline-offset-4 hover:decoration-2"
              >
                5.0 from 24 ratings
              </a>{' '}
              in the Chrome Web Store
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="What it does"
        className="mx-auto max-w-7xl space-y-20 px-4 pb-24 sm:px-6 lg:space-y-28 lg:pb-32"
      >
        <BoutLine {...mainEvent} big />
        <BoutLine {...coMain} big />
        <div className="grid gap-x-16 gap-y-16 md:grid-cols-2 lg:gap-y-20">
          {undercard.map(bout => (
            <BoutLine key={bout.corners[0]} {...bout} />
          ))}
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6">
          <h2 className="mb-10 text-2xl font-bold">The fine print</h2>
          <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {finePrint.map(([question, answer]) => (
              <div key={question}>
                <dt className="font-bold">{question}</dt>
                <dd className="mt-2 leading-relaxed text-[#ccc]">{answer}</dd>
              </div>
            ))}
            <div>
              <a
                href={siteConfig.links.chrome}
                className="inline-flex h-14 items-center rounded-md bg-primary px-7 text-lg font-bold text-primary-foreground transition-colors hover:bg-[#d20a0a]"
              >
                Add to Chrome
              </a>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
