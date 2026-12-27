import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy - UFC Calendar',
  description:
    'What the UFC Calendar browser extension and website collect, how we use it and who receives it.',
};

const EMAIL = 'castleridge.labs@gmail.com';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-4">
    <h2 className="text-xl font-bold text-foreground">{title}</h2>
    {children}
  </section>
);

const Label = ({ children }: { children: React.ReactNode }) => (
  <strong className="text-foreground">{children}</strong>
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
          <h1 className="font-display text-5xl font-black leading-none text-foreground [font-stretch:75%]">
            Privacy Policy
          </h1>
          <p>Last updated: December 26, 2026</p>
          <p>
            UFC Calendar is a browser extension and website made by Castleridge Labs. You don&apos;t
            need an account to use it.
          </p>
        </header>

        <Section title="What we collect">
          <List>
            <li>A random ID, with the fights and fighters you save and your picks and ratings</li>
            <li>Your IP address and records of requests to our server</li>
            <li>Usage, performance and error data</li>
            <li>Your answers, if you choose to fill in our feedback survey</li>
          </List>
          <p>We don&apos;t read the pages you visit or your browsing history.</p>
        </Section>

        <Section title="How we use it">
          <p>
            We use this data to provide, protect and improve UFC Calendar. We don&apos;t sell it or
            use it for advertising or credit decisions.
          </p>
        </Section>

        <Section title="Who receives it">
          <p>We use service providers that receive data for:</p>
          <List>
            <li>
              <Label>Hosting:</Label> running our website and server, and storing data
            </li>
            <li>
              <Label>Analytics:</Label> understanding how UFC Calendar is used and how well it
              performs
            </li>
            <li>
              <Label>Error reports:</Label> finding and fixing problems
            </li>
            <li>
              <Label>Surveys:</Label> collecting your answers, if you choose to give them
            </li>
          </List>
          <p>
            Fighter photos and some icons load from other companies&apos; servers, which receive
            your IP address. We may also share data if the law requires it.
          </p>
          <p>
            Our analytics include Google Analytics.{' '}
            <A href="https://policies.google.com/technologies/partner-sites">
              Learn how Google uses data from apps that use its services
            </A>
            .
          </p>
        </Section>

        <Section title="Google user data (Google Calendar)">
          <p>Connecting Google Calendar is optional, where available.</p>
          <p>
            <Label>Access:</Label> UFC Calendar can create a &quot;UFC Fights&quot; calendar and
            read, add, change and delete its events. It can&apos;t access your other calendars.
          </p>
          <p>
            <Label>Use:</Label> We use this access only to keep your followed fighters&apos; fights
            up to date.
          </p>
          <p>
            <Label>Sharing:</Label> We don&apos;t sell or share this data, and it isn&apos;t sent to
            our server.
          </p>
          <p>
            <Label>Protection:</Label> Data is encrypted between your browser and Google.
          </p>
          <p>
            <Label>Keeping and deleting:</Label> Events stay in your Google account until you delete
            them. You can disconnect in the extension&apos;s settings or on your{' '}
            <A href="https://myaccount.google.com/connections">Google Account page</A>.
          </p>
          <p>
            <Label>AI:</Label> We don&apos;t use this data to develop, improve or train AI models.
          </p>
          <p>
            <Label>Limited Use:</Label> UFC Calendar&apos;s use and transfer to any other app of
            information received from Google APIs will adhere to the{' '}
            <A href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </A>
            , including the Limited Use requirements. Our use of information received from Google
            APIs will also adhere to the{' '}
            <A href="https://developer.chrome.com/docs/webstore/program-policies/limited-use">
              Chrome Web Store User Data Policy
            </A>
            , including the Limited Use requirements.
          </p>
        </Section>

        <Section title="Changes and contact">
          <p>
            We&apos;ll post changes here and update the date. Questions:{' '}
            <A href={`mailto:${EMAIL}`}>{EMAIL}</A>.
          </p>
        </Section>
      </article>
    </main>
  );
}
