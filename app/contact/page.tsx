import type { Metadata } from 'next';
import { TextPage } from '@/components/text-page';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Contact - UFC Calendar',
  description: 'Report a problem or suggest a feature for UFC Calendar.',
};

const link = 'text-foreground underline underline-offset-4';

export default function ContactPage() {
  return (
    <TextPage title="Contact">
      <p>
        Email{' '}
        <a href={`mailto:${siteConfig.email}`} className={link}>
          {siteConfig.email}
        </a>{' '}
        with questions, problems or ideas.
      </p>
      <p>
        You can also talk to us and other fans on{' '}
        <a href={siteConfig.links.discord} className={link}>
          Discord
        </a>
        .
      </p>
      <p>
        If something looks wrong, tell us which event or fight it was and which browser you use.
        That helps us find it faster.
      </p>
    </TextPage>
  );
}
