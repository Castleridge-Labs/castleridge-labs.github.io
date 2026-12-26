import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy - UFC Calendar',
  description:
    'What the UFC Calendar browser extension and website collect, why, and how to have it deleted.',
};

const EMAIL = 'castleridge.labs@gmail.com';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-4">
    <h2 className="text-xl font-bold text-foreground">{title}</h2>
    {children}
  </section>
);

const List = ({ children }: { children: React.ReactNode }) => (
  <ul className="list-disc space-y-2 pl-5">{children}</ul>
);

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-foreground underline underline-offset-4 hover:decoration-2">
    {children}
  </Link>
);

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-2xl space-y-10 px-4 py-16 lg:py-24 leading-relaxed text-muted-foreground">
        <header className="space-y-4">
          <h1 className="font-display text-5xl font-black leading-none [font-stretch:75%] text-foreground">
            Privacy Policy
          </h1>
          <p>Last updated: December 26, 2026</p>
          <p>
            UFC Calendar is a browser extension and website made by Castleridge Labs. You use it
            without an account, and we don&apos;t ask for your name or email address. This page says
            what we collect, why, and how to have it deleted.
          </p>
        </header>

        <Section title="What we collect">
          <List>
            <li>
              <strong className="text-foreground">A random ID.</strong> The extension creates it the
              first time it runs and keeps it in your browser&apos;s synced storage. It links your
              saved choices to you without knowing who you are.
            </li>
            <li>
              <strong className="text-foreground">Your choices.</strong> The fights you bookmark,
              your picks and votes, and the fighters you follow. We store them with your random ID.
            </li>
            <li>
              <strong className="text-foreground">Request data.</strong> When the extension contacts
              our server, we record the IP address, the time and the address requested, which can
              include your random ID.
            </li>
            <li>
              <strong className="text-foreground">Usage and error data.</strong> The extension tells
              Google Analytics which features are used, with a separate random ID. It sends error
              reports and a small sample of performance data to Sentry. The website uses Vercel to
              count visits and measure speed.
            </li>
          </List>
          <p>
            The extension does not read the pages you visit or your browsing history. Settings such
            as dark mode and hidden results stay in your browser&apos;s storage.
          </p>
        </Section>

        <Section title="Google Calendar">
          <p>
            Connecting Google Calendar is optional. If you connect it, Google asks for your
            permission first. The permission covers only calendars that UFC Calendar creates. The
            extension can&apos;t see your other calendars.
          </p>
          <List>
            <li>
              It creates a calendar called &quot;UFC Fights&quot;. It reads, adds, changes and
              deletes events in that calendar to keep your followed fighters&apos; fights up to
              date.
            </li>
            <li>
              This happens between your browser and Google. Your Google sign-in and calendar data
              are never sent to our server, and we don&apos;t share them with anyone.
            </li>
            <li>
              The extension keeps the calendar&apos;s ID, and the IDs of deleted events, in your
              browser&apos;s storage. Your browser may sync them between your own devices.
            </li>
            <li>
              You can disconnect in the extension&apos;s settings, or on your{' '}
              <A href="https://myaccount.google.com/connections">Google Account page</A>. The
              calendar stays until you delete it in Google Calendar.
            </li>
          </List>
          <p>
            UFC Calendar&apos;s use and transfer of information received from Google APIs follows
            the{' '}
            <A href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </A>
            , including the Limited Use requirements.
          </p>
          <p>
            The separate &quot;Add to Google Calendar&quot; button only opens Google Calendar with
            the event filled in. It gives us no access to your account.
          </p>
        </Section>

        <Section title="How we use it">
          <p>
            We use this data to show your saved choices, count votes, keep the service secure and
            working, and decide what to improve. We don&apos;t sell it. We don&apos;t use it for
            advertising or to judge credit.
          </p>
          <p>
            The use of information received from Google Chrome APIs follows the{' '}
            <A href="https://developer.chrome.com/docs/webstore/program-policies/limited-use">
              Chrome Web Store User Data Policy
            </A>
            , including the Limited Use requirements.
          </p>
        </Section>

        <Section title="Who processes it">
          <List>
            <li>Amazon Web Services runs our server and database, in the United States.</li>
            <li>Google Analytics receives usage events.</li>
            <li>Sentry receives error and performance reports.</li>
            <li>Vercel hosts this website and counts visits.</li>
            <li>Typeform receives your answers if you fill in our survey on this website.</li>
          </List>
          <p>We otherwise share data only if the law requires it.</p>
        </Section>

        <Section title="How long we keep it, and deleting it">
          <p>
            We keep your choices and request data while the service runs, or until you ask us to
            delete them. Removing the extension does not delete them from our server.
          </p>
          <p>
            To get a copy or have your data deleted, email <A href={`mailto:${EMAIL}`}>{EMAIL}</A>.
            We don&apos;t know who you are from the data alone, so we will help you find your random
            ID first.
          </p>
        </Section>

        <Section title="Changes and contact">
          <p>
            If this policy changes, we update this page and the date at the top. Questions go to{' '}
            <A href={`mailto:${EMAIL}`}>{EMAIL}</A>.
          </p>
        </Section>
      </article>
    </main>
  );
}
