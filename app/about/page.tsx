import type { Metadata } from 'next';
import { InstallButtons } from '@/components/install-buttons';
import { TextPage } from '@/components/text-page';

export const metadata: Metadata = {
  title: 'About - UFC Calendar',
  description: 'Who makes UFC Calendar, and why.',
};

export default function AboutPage() {
  return (
    <TextPage title="Made by fans who kept missing fights">
      <p>
        UFC Calendar started with a simple frustration: missing fights. Cards start at odd hours,
        land in someone else’s time zone and change at the last minute. So we built the thing we
        wanted, which is the whole card, one click away in the browser.
      </p>
      <p>
        UFC Calendar is made by Castleridge Labs. It’s free, it works without an account, and it’s
        still being improved. If something is wrong or missing, tell us and we’ll look at it.
      </p>
      <p>UFC Calendar isn’t affiliated with the UFC.</p>
      <div className="pt-4">
        <InstallButtons />
      </div>
    </TextPage>
  );
}
