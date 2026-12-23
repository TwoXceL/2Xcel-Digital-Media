/** Smaller services next to the eight main ones. This list is the only place their prices live. Elliot offers only the ones with a `say` line. */
export const ADD_ON_SERVICES: { name: string; price: string; goesWith: string; need: string; what: string; say?: string }[] = [
  {
    name: 'Lead Response Assessment',
    price: '$999 one-time',
    goesWith: '24/7 AI Voice Agents, Business Automations',
    need: 'thinks inquiries are slipping through',
    what: 'For 7 days we act like a customer on your web forms, chat, and booking, then score how fast and how often you got back to us. We always get written permission before testing.',
    say: 'A lot of businesses don\'t know how many inquiries they miss, so we test it. With your written permission, we pose as a customer for 7 days and try your web forms, your chat, and your booking. Then we show you how long each reply took and which ones never got answered.',
  },
  {
    name: 'Call Scorecards',
    price: '$499 setup + $499 per month',
    goesWith: '24/7 AI Voice Agents',
    need: 'wants to know how calls are really going',
    what: 'We turn your recorded calls into written notes and score them for bookings, missed sales, and coaching tips. The team goes over call recording consent with you first.',
  },
  {
    name: 'Offline Marketing Scorecard',
    price: '$499 setup + $249 per month',
    goesWith: 'Ad Management, Business Scoreboards',
    need: 'uses mailers, yard signs, or vehicle wraps',
    what: 'Trackable QR codes and short links that show which printed pieces bring people in.',
  },
  {
    name: 'Bid Radar',
    price: '$499 setup + $349 per month',
    goesWith: 'Business Automations',
    need: 'bids on contracts or tenders',
    what: 'We watch bidding and tender websites and send you a summary of the ones that match your trade. We never promise you will win a bid.',
  },
  {
    name: 'One Inbox',
    price: '$999 setup + $149 per month for 5 users',
    goesWith: 'Social Media Plans, Custom Websites',
    need: 'has messages scattered across apps',
    what: 'Website chat, WhatsApp, Instagram, Facebook, email, and texts all in one shared inbox.',
  },
  {
    name: 'Review Routing',
    price: '$499 setup + $99 per month',
    goesWith: 'Business Automations',
    need: 'wants to catch unhappy customers early',
    what: 'A short survey after each job or call, with an alert so you can put things right. Never say it hides, filters, or blocks bad reviews.',
  },
  {
    name: 'Speed to Lead',
    price: '$999 setup + $149 per month',
    goesWith: 'Business Automations, Custom Websites',
    need: 'is slow to reply to new inquiries',
    what: 'Built to text new inquiries within about 60 seconds, save them to your customer list, and alert you.',
    say: 'How long does it take you to get back to someone new? We can set it up so they get a text in about 60 seconds. It saves them to your customer list and lets you know to follow up.',
  },
];

export const OFFERED_ADD_ONS = ADD_ON_SERVICES.filter((s) => s.say);

/** The 10% kickoff credit has no approved amounts for these, including the dashboard we do not sell yet. */
export const isAddOnService = (service: string) =>
  [...ADD_ON_SERVICES.map((s) => s.name), 'Owner Dashboard'].some((name) => service.toLowerCase().includes(name.toLowerCase()));
