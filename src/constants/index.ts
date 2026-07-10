export const ROUTES = {
  HOME: '/',
  PRODUCT: '/product',
  ABOUT_US: '/about-us',
  CONTACT_US: '/contact-us',
  CAREERS: '/careers',
} as const;

export const EXTERNAL_LINKS = {
  EMAIL: 'mailto:support@trulogik.com',
  PHONE: 'tel:+11231231234',
} as const;

export const ANIMATION_DURATIONS = {
  MARQUEE: 40,
  OPERATIONS_SCROLL: 60,
} as const;

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;

export const SCROLL_ANIMATION_DEFAULTS = {
  THRESHOLD: 0.1,
  ROOT_MARGIN: '0px 0px -50px 0px',
  TRIGGER_ONCE: true,
} as const;

export const AUTO_SCROLL_DEFAULTS = {
  SCROLL_SPEED: 0.5,
  ENABLED: true,
  INTERSECTION_THRESHOLD: 0.1,
} as const;

export const CAREERS_WHY_POINTS = [
  'Work on meaningful healthcare problems',
  'Shape AI-native products from the ground up',
  'Cohesive teams, real ownership',
  'Build for operational clarity and impact',
  'Grow with a product-focused team',
] as const;

export const HOME_HERO = {
  PHRASES: [
    'Reduce costs...',
    'Improve accuracy...',
    'Accelerate decisions...',
  ],
  TYPING_SPEED: 55,
  DELETING_SPEED: 38,
  PAUSE_COMPLETE: 1800,
  PAUSE_DELETED: 260,
} as const;
