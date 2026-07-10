'use client';

import React from 'react';
import { aboutContent } from '@/content/about';
import { motion } from 'framer-motion';
import ScrollAnimatedSection from '@/components/common/ScrollAnimatedSection/ScrollAnimatedSection';

const WhyComplicatedBanner: React.FC = () => {
  const data = aboutContent.aboutUsWhyComplicated;

  const highlightPhrase = data.highlightPhrase ?? 'Healthcare Operations';
  const headline = data.headline;
  const headlineIndex = headline.indexOf(highlightPhrase);
  const headlinePre =
    headlineIndex !== -1 ? headline.slice(0, headlineIndex) : headline;
  const headlinePost =
    headlineIndex !== -1
      ? headline.slice(headlineIndex + highlightPhrase.length)
      : '';

  return (
    <section className="relative overflow-hidden bg-[#155AD10F] min-h-svh flex flex-col justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 'clamp(60px, 9.3vw, 134px)',
          height: 'clamp(60px, 9.3vw, 134px)',
          left: 'clamp(10px, 1.18vw, 17px)',
          top: 'clamp(15px, 1.94vw, 28px)',
          background:
            'linear-gradient(109deg, rgba(0, 217, 165, 0.64) 0%, rgba(0, 183, 139, 0.16) 100%)',
          border: '3px solid rgba(135, 234, 151, 0.80)',
          backdropFilter: 'blur(50px)',
          WebkitBackdropFilter: 'blur(50px)',
          rotate: -90,
        }}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        animate={{
          scale: [1, 1.15, 1],
          boxShadow: [
            '0 0 40px rgba(0, 217, 165, 0.3)',
            '0 0 60px rgba(0, 217, 165, 0.5)',
            '0 0 40px rgba(0, 217, 165, 0.3)',
          ],
        }}
      />

      <motion.span
        aria-hidden="true"
        className="hidden md:block absolute rounded-full pointer-events-none"
        style={{
          width: 'clamp(30px, 3.61vw, 52px)',
          height: 'clamp(30px, 3.61vw, 52px)',
          right: 'clamp(10px, 48.75vw, 702px)',
          top: 'clamp(50px, 6.94vw, 100px)',
          background:
            'linear-gradient(109deg, rgba(0, 217, 165, 0.64) 0%, rgba(0, 183, 139, 0.16) 100%)',
          border: '3px solid rgba(135, 234, 151, 0.80)',
          backdropFilter: 'blur(50px)',
          WebkitBackdropFilter: 'blur(50px)',
        }}
        initial={{ opacity: 0, scale: 0, rotate: -90 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -90 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.2, 1],
          rotate: [-90, -70, -90],
          boxShadow: [
            '0 0 30px rgba(0, 217, 165, 0.4)',
            '0 0 50px rgba(0, 217, 165, 0.6)',
            '0 0 30px rgba(0, 217, 165, 0.4)',
          ],
        }}
      />

      <motion.span
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 'clamp(30px, 3.47vw, 50px)',
          height: 'clamp(30px, 3.47vw, 50px)',
          bottom: 'clamp(5%, 8%, 8%)',
          right: 'clamp(5%, 15%, 20%)',
          background:
            'linear-gradient(109deg, rgba(21, 90, 209, 0.64) 0%, rgba(0, 122, 255, 0.16) 100%)',
          backdropFilter: 'blur(50px)',
          WebkitBackdropFilter: 'blur(50px)',
        }}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        animate={{
          x: [0, 15, 0],
          y: [0, -15, 0],
          scale: [1, 1.25, 1],
          boxShadow: [
            '0 0 30px rgba(21, 90, 209, 0.4)',
            '0 0 50px rgba(21, 90, 209, 0.7)',
            '0 0 30px rgba(21, 90, 209, 0.4)',
          ],
        }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 'clamp(80px, 12vw, 200px)',
          height: 'clamp(80px, 12vw, 200px)',
          right: '8%',
          top: '20%',
          background:
            'radial-gradient(circle, rgba(54,98,227,0.07) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 'clamp(60px, 10vw, 160px)',
          height: 'clamp(60px, 10vw, 160px)',
          left: '12%',
          bottom: '15%',
          background:
            'radial-gradient(circle, rgba(0,217,165,0.06) 0%, transparent 70%)',
          filter: 'blur(35px)',
        }}
        animate={{
          y: [0, -24, 0],
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.45, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          delay: 2,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] w-full px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 py-8 sm:py-10 md:py-12 lg:py-14">
        <div className="flex flex-col gap-4 items-start lg:flex-row lg:items-center lg:justify-center">
          <ScrollAnimatedSection
            animationType="fadeInLeft"
            delay={0}
            className="w-full text-left lg:w-auto lg:pr-8 lg:text-right"
          >
            <h2
              className="font-poppins font-bold leading-[1.2] text-[#111827]"
              style={{ fontSize: 'clamp(28px, 3.33vw, 48px)' }}
            >
              <span className="inline lg:block">Our</span>
              <span className="inline lg:hidden"> </span>
              <span className="inline lg:block">Story</span>
            </h2>
            <p
              className="mt-1 font-poppins text-[#111827]"
              style={{ fontSize: 'clamp(18px, 2.1vw, 26px)' }}
            >
              It started with a question...
            </p>
          </ScrollAnimatedSection>

          <ScrollAnimatedSection
            animationType="fadeIn"
            delay={100}
            className="hidden lg:flex lg:self-stretch lg:items-center"
          >
            <div className="flex-shrink-0 w-[4px] h-full min-h-[60px] bg-[#3662E3] rounded-full" />
          </ScrollAnimatedSection>

          <ScrollAnimatedSection
            animationType="fadeInRight"
            delay={200}
            className="w-full self-start text-left lg:max-w-md lg:self-auto lg:pl-8"
          >
            <h3
              className="font-orelega leading-tight text-[#111827]"
              style={{ fontSize: 'clamp(26px, 3.33vw, 48px)' }}
            >
              {headlineIndex === -1 ? (
                headline
              ) : (
                <>
                  <span>{headlinePre}</span>
                  <br className="hidden lg:block" />
                  <span className="inline lg:hidden"> </span>
                  <span className="text-[#3662E3] whitespace-nowrap">
                    {highlightPhrase}
                  </span>
                  <br className="hidden lg:block" />
                  <span className="inline lg:hidden"> </span>
                  <span>{headlinePost}</span>
                </>
              )}
            </h3>
          </ScrollAnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default WhyComplicatedBanner;
