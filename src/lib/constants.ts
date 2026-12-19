export const SITE_CONFIG = {
  name: 'SharingWala',
  legalName: 'SharingWala Technologies Private Limited',
  appDisplayName: 'SharingWala',
  domain: 'sharingwala.com',
  apiUrl: process.env.SHARINGWALA_API_URL || 'https://api.sharingwala.com/api/v1',
  supportEmail: 'support@sharingwala.com',
  // No public phone helpline yet: add one here (and SAFETY_HELPLINE on the API) when it exists.
  tagline: 'Smarter Workplace Carpooling & Bikepooling',
  description:
    'SharingWala connects verified daily commuters for affordable, safe carpooling and bikepooling. Cut fuel expenses, eliminate traffic stress, and travel safely with trusted professionals.',
  primaryColor: '#F5B00B',
  accentColor: '#07090D',
  downloadUrls: {
    android: 'https://play.google.com/store/apps/details?id=com.sharingwala',
    ios: 'https://apps.apple.com/app/sharingwala-carpool/id6470000000',
  },
  socials: {
    twitter: 'https://twitter.com/sharingwala',
    linkedin: 'https://linkedin.com/company/sharingwala',
    instagram: 'https://instagram.com/sharingwala',
    github: 'https://github.com/sharingwala',
  },
};

/** Main services: shown first in the header and as tiles in the mobile menu. */
export const NAV_PRIMARY = [
  { name: 'Rides', href: '/rides', blurb: 'Carpool & bikepool' },
  { name: 'Stays', href: '/stays', blurb: 'Verified homestays' },
  { name: 'Parking', href: '/parking', blurb: 'Hourly to monthly' },
  { name: 'Trip planner', href: '/trip-planner', blurb: 'Budget a getaway' },
];

/** Learn-more pages: in the header's More menu and the mobile menu list. */
export const NAV_MORE = [
  { name: 'How it works', href: '/how-it-works' },
  { name: 'Safety & features', href: '/features' },
  { name: 'Explore', href: '/explore' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Help centre', href: '/support' },
  { name: 'Contact', href: '/contact' },
];

export const NAV_LINKS = [{ name: 'Home', href: '/' }, ...NAV_PRIMARY, ...NAV_MORE];

export const FOOTER_NAV = {
  product: [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Features & Safety', href: '/features' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Explore Trips & Meetups', href: '/explore' },
    { name: 'Find a ride', href: '/rides' },
    { name: 'HomelyStay: Book a homestay', href: '/stays' },
    { name: 'Find parking', href: '/parking' },
    { name: 'Trip Planner', href: '/trip-planner' },
    { name: 'Host your home', href: '/stays/host' },
    { name: 'List your parking', href: '/parking/host' },
    { name: 'Download Application', href: '/download' },
  ],
  support: [
    { name: 'Help & Support Center', href: '/support' },
    { name: 'Frequently Asked Questions', href: '/faq' },
    { name: 'Community Guidelines', href: '/community-guidelines' },
    { name: 'Contact Support Team', href: '/contact' },
    { name: 'Resources & Tech Blog', href: '/blog' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Carpooling Disclaimer', href: '/disclaimer' },
    { name: 'Editorial Standards', href: '/editorial-policy' },
    { name: 'Request Account Deletion', href: '/account-deletion' },
  ],
};


/** Contact form topics (sent to the support API as the ticket category). */
export const CONTACT_CATEGORIES = [
  'GENERAL',
  'ACCOUNT',
  'SAFETY',
  'VERIFICATION',
  'RIDE_ISSUE',
  'PARTNERSHIP',
] as const;

export const CONTACT_CATEGORY_LABELS: Record<(typeof CONTACT_CATEGORIES)[number], string> = {
  GENERAL: 'General question',
  ACCOUNT: 'My account',
  SAFETY: 'Safety concern',
  VERIFICATION: 'Driver / KYC verification',
  RIDE_ISSUE: 'Problem with a ride',
  PARTNERSHIP: 'Partnership / business',
};
