/** Smaller services Elliot can offer next to the eight main ones. This list is the only place their prices live. */
export const ADD_ON_SERVICES = [
  {
    name: 'Lead Response Assessment',
    price: '$999 one-time',
    goesWith: '24/7 AI Voice Agents, Business Automations',
    need: 'thinks inquiries are slipping through',
    what: 'For 7 days we act like a customer on your web forms, chat, and booking, then score how fast and how often you got back to us. We always get written permission before testing.',
  },
  {
    name: 'Call Scorecards',
    price: '$500 setup + $500 per month',
    goesWith: '24/7 AI Voice Agents',
    need: 'wants to know how calls are really going',
    what: 'We turn your recorded calls into written notes and score them for bookings, missed sales, and coaching tips. The team goes over call recording consent with you first.',
  },
  {
    name: 'Offline Marketing Scorecard',
    price: '$500 setup + $250 per month',
    goesWith: 'Ad Management, Business Scoreboards',
    need: 'uses mailers, yard signs, or vehicle wraps',
    what: 'Trackable QR codes and short links that show which printed pieces bring people in.',
  },
  {
    name: 'Bid Radar',
    price: '$500 setup + $350 per month',
    goesWith: 'Business Automations',
    need: 'bids on contracts or tenders',
    what: 'We watch bidding and tender websites and send you a summary of the ones that match your trade. We never promise you will win a bid.',
  },
  {
    name: 'One Inbox',
    price: '$1,000 setup + $150 per month for 5 users',
    goesWith: 'Social Media Plans, Custom Websites',
    need: 'has messages scattered across apps',
    what: 'Website chat, WhatsApp, Instagram, Facebook, email, and texts all in one shared inbox.',
  },
  {
    name: 'Review Routing',
    price: '$500 setup + $100 per month',
    goesWith: 'Business Automations',
    need: 'wants to catch unhappy customers early',
    what: 'A short survey after each job or call, with an alert so you can put things right. Never say it hides, filters, or blocks bad reviews.',
  },
  {
    name: 'Speed to Lead',
    price: '$1,000 setup + $150 per month',
    goesWith: 'Business Automations, Custom Websites',
    need: 'is slow to reply to new inquiries',
    what: 'Built to text new inquiries within about 60 seconds, save them to your customer list, and alert you.',
  },
];

/** The 10% kickoff credit has no approved amounts for these, including the dashboard we do not sell yet. */
export const isAddOnService = (service: string) =>
  [...ADD_ON_SERVICES.map((s) => s.name), 'Owner Dashboard'].some((name) => service.toLowerCase().includes(name.toLowerCase()));
