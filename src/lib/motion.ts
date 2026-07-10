import type { Transition } from 'framer-motion';

const easeOutSoft = [0.16, 1, 0.3, 1] as const;

export const viewportOnce = { once: true, margin: '-80px' } as const;

/** Heading reveal: slides in from the left while fading in. */
export const fadeInLeft = {
  initial: { opacity: 0, x: -32 },
  whileInView: { opacity: 1, x: 0 },
  viewport: viewportOnce,
  transition: { duration: 0.95, ease: easeOutSoft } satisfies Transition,
};

/** Body text reveal: fades up with a soft blur-to-sharp focus pull. */
export const fadeInBlurUp = {
  initial: { opacity: 0, y: 18, filter: 'blur(8px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: viewportOnce,
  transition: { duration: 0.75, delay: 0.15, ease: 'easeOut' } satisfies Transition,
};

/** Whole-section reveal: gentle fade + rise, used to wrap a full CTA section. */
export const fadeInSection = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: viewportOnce,
  transition: { duration: 0.7, ease: 'easeOut' } satisfies Transition,
};

/** Illustration reveal: scales/rises in, with a matching hover lift. */
export const scaleInVisual = {
  initial: { opacity: 0, y: 28, scale: 0.96 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: viewportOnce,
  transition: { duration: 0.85, ease: 'easeOut', delay: 0.1 } satisfies Transition,
  whileHover: {
    y: -8,
    scale: 1.02,
    transition: { duration: 0.25, ease: 'easeOut' } satisfies Transition,
  },
};
