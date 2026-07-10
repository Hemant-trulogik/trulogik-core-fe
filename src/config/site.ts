// TODO: point this at the real production domain once it's known —
// it drives canonical URLs, sitemap.xml, robots.txt, and OpenGraph/Twitter tags.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.trulogik.com'
).replace(/\/$/, '');

export const siteName = 'Trulogik';
export const siteTagline = 'The Intelligence Layer for Payer Operations';

export const siteRoutes = [
  '/',
  '/products',
  '/about-us',
  '/contact-us',
  '/careers',
] as const;
