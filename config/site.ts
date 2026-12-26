export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: 'UFC Calendar',
  description:
    'A free Chrome and Edge extension for UFC fans. Every card in your time zone, live results, and a switch that hides them until you have watched.',
  mainNav: [
    { title: 'Releases', href: '/releases' },
    { title: 'About', href: '/about' },
    { title: 'Contact', href: '/contact' },
  ],
  email: 'castleridge.labs@gmail.com',
  links: {
    facebook: 'https://www.facebook.com/castleridgelabs',
    twitter: 'https://twitter.com/CastleridgeL',
    buymeacoffee: 'https://www.buymeacoffee.com/castleridgelabs',
    discord: 'https://discord.gg/dbksy6WqR8',
    // The extension as a web page. The sidepanel layout fills the width it gets.
    webApp: 'https://main.dge8uvx5u74zp.amplifyapp.com/?context=sidepanel',
    chrome:
      'https://chromewebstore.google.com/detail/ufc-calendar/pdagojbjdekpdicaefbiolkpgobiaoch',
    edge: 'https://microsoftedge.microsoft.com/addons/detail/ufc-calendar/nhdnpeojmfmonkdhohohokcfkphcpdpc',
  },
};
