'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useFullPageScroll } from '@/hooks/useFullPageScroll';
import ContactCtaLink from '@/components/common/ContactCtaLink/ContactCtaLink';
import { pageMetadataContent } from '@/content/metadata';
import careersHeroIllustration from '@/assets/images/careers-hero-illustration.png';
import careersWhyIllustration from '@/assets/images/careers-why-illustration.png';
import careersOpportunitiesIllustration from '@/assets/images/careers-opportunities-illustration.png';
import careersSocialIllustration from '@/assets/images/careers-social-illustration.png';
import { CAREERS_WHY_POINTS } from '@/constants';

const MotionImage = motion.create(Image);

function CheckIcon() {
  return (
    <svg
      className="size-6 shrink-0 text-[#155AD1]"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path
        d="M8 12l2.5 2.5L16 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CareersPage: React.FC = () => {
  const { ref } = useFullPageScroll(4);
  const prefersReducedMotion = useReducedMotion();
  const linkedIn = pageMetadataContent.pages.careers.linkedIn;

  return (
    <main className="w-full text-[#111827]">
      <div ref={ref(0)} className="snap-section bg-[#F2F4F7]">
        <div className="mx-auto w-full max-w-[1280px] px-6 py-12 sm:px-8 md:py-16 lg:px-12 lg:py-20">
          <motion.section
            className="grid items-center gap-10 lg:grid-cols-[480px_minmax(0,1fr)] lg:gap-12"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <motion.div
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.05, ease: 'easeOut' }}
              className="text-left"
            >
              <h1 className="font-orelega text-[44px] leading-[1.2] text-[#155AD1] sm:text-[50px] md:text-[56px]">
                Build the future of Payer operations with us
              </h1>
              <p className="mt-6 font-poppins text-[22px] font-semibold leading-[1.45] text-[#111827] sm:text-[24px]">
                Help shape AI-native solutions that simplify healthcare
                operations and drive smarter decisions.
              </p>
            </motion.div>
            <motion.div
              className="mx-auto w-full max-w-[660px]"
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.62, delay: 0.08, ease: 'easeOut' }}
            >
              <MotionImage
                src={careersHeroIllustration}
                alt="Professional working with a laptop in a modern office setup"
                className="h-auto w-full object-contain max-h-[320px] sm:max-h-[320px] md:max-h-[480px]"
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                      duration: 5.5,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      repeatType: 'loop',
                    }
                }
              />
            </motion.div>
          </motion.section>
        </div>
      </div>
      <div ref={ref(1)} className="snap-section bg-[#E5E7EB]">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-6 py-10 sm:px-8 md:py-12 lg:grid-cols-[minmax(0,480px)_minmax(0,560px)] lg:gap-28 lg:px-12 lg:py-10">
          <motion.div
            className="mx-auto w-full max-w-[480px]"
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <MotionImage
              src={careersWhyIllustration}
              alt="Illustration of problem solving and strategic thinking"
              className="h-auto w-full object-contain"
              animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                    duration: 5.8,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatType: 'loop',
                  }
              }
            />
          </motion.div>

          <motion.div
            className="w-full rounded-[40px] px-5 py-8 text-left md:px-6 md:py-36"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.62, delay: 0.08, ease: 'easeOut' }}
          >
            <h2 className="font-orelega text-[40px] leading-[1.1] text-[#155AD1] sm:text-[44px] md:text-[48px]">
              Why Trulogik?
            </h2>
            <ul
              className="mt-7 flex max-w-[800px] flex-col gap-3 text-left"
              role="list"
            >
              {CAREERS_WHY_POINTS.map((item, index) => (
                <motion.li
                  key={item}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.42,
                    delay: prefersReducedMotion ? 0 : 0.05 * index,
                    ease: 'easeOut',
                  }}
                >
                  <CheckIcon />
                  <span className="font-poppins text-[20px] font-semibold leading-6 text-[#111827]">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <div ref={ref(2)} className="snap-section bg-[#F2F4F7]">
        <div className="mx-auto w-full max-w-[1280px] px-6 py-12 lg:px-12 lg:py-20">
          <motion.section
            className="grid items-center gap-10 lg:grid-cols-[540px_minmax(0,510px)] lg:justify-between lg:gap-[30px]"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <motion.div
              className="rounded-[40px] px-5 py-8 text-left md:px-6 lg:py-32"
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.05, ease: 'easeOut' }}
            >
              <h2 className="font-orelega text-[40px] leading-[1.15] text-[#155AD1] sm:text-[44px] md:text-[48px]">
                Explore opportunities at Trulogik
              </h2>
              <p className="mt-8 font-poppins text-[22px] leading-[1.5] text-[#111827] sm:text-[24px] sm:leading-[1.55]">
                We&apos;re building intelligent products that simplify
                healthcare operations through AI and automation. Visit our
                LinkedIn page to explore current openings and learn more about
                careers at Trulogik.
              </p>
              <ContactCtaLink
                href={linkedIn.jobsUrl}
                className="mt-10"
                aria-label="View open positions on LinkedIn (opens in a new tab)"
              >
                View Open Positions
              </ContactCtaLink>
            </motion.div>

            <motion.div
              className="mx-auto w-full max-w-[510px]"
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.62, delay: 0.08, ease: 'easeOut' }}
            >
              <MotionImage
                src={careersOpportunitiesIllustration}
                alt="Two professionals discussing opportunities"
                className="h-auto w-full object-contain"
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                      duration: 5.6,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      repeatType: 'loop',
                    }
                }
              />
            </motion.div>
          </motion.section>
        </div>
      </div>
      <div ref={ref(3)} className="snap-section bg-[#D9F3FA]">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-8 py-12 sm:px-8 lg:py-14 lg:grid-cols-[600px_minmax(0,437px)] lg:justify-between lg:px-16">
          <motion.div
            className="flex flex-col items-start gap-10 text-left"
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div>
              <h2 className="font-poppins text-[40px] font-bold leading-[1.16] text-[#111827] sm:text-[44px] md:text-[48px] md:leading-[56px]">
                Don&apos;t see the right role?
              </h2>
              <p className="mt-5 max-w-[420px] font-poppins text-[22px] leading-[1.5] text-[#111827] sm:text-[24px] sm:leading-[1.55]">
                We&apos;re always interested in hearing from thoughtful
                builders, operators, and problem-solvers.
              </p>
            </div>
            <ContactCtaLink
              href={linkedIn.companyUrl}
              aria-label="Follow Trulogik on LinkedIn (opens in a new tab)"
            >
              Follow us on LinkedIn
            </ContactCtaLink>
          </motion.div>

          <motion.div
            className="mx-auto w-full max-w-[437px]"
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.62, delay: 0.08, ease: 'easeOut' }}
          >
            <MotionImage
              src={careersSocialIllustration}
              alt="Social network illustration with team members"
              className="h-auto w-full object-contain"
              animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                    duration: 5.7,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatType: 'loop',
                  }
              }
            />
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default CareersPage;
