'use client';

import React from 'react';
import Image from 'next/image';
import { aboutContent } from '@/content/about';
import internationalIllustration from '@/assets/images/International.png';
import ScrollAnimatedSection from '@/components/common/ScrollAnimatedSection/ScrollAnimatedSection';
import { motion } from 'framer-motion';

const MotionImage = motion.create(Image);

const WhyComplicatedSection: React.FC = () => {
  const data = aboutContent.aboutUsWhyComplicated;

  return (
    <section className="relative overflow-hidden bg-white min-h-svh flex flex-col justify-center">
      <div className="relative mx-auto max-w-[1280px] w-full px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 py-12 sm:py-14 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 sm:gap-12 md:gap-14 lg:gap-16">
          <ScrollAnimatedSection
            animationType="fadeInLeft"
            delay={0}
            className="w-full lg:w-[40%] flex-shrink-0"
          >
            <div className="relative w-full">
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  width: 'clamp(60px, 8.26vw, 119px)',
                  height: 'clamp(60px, 8.26vw, 119px)',
                  top: 'clamp(-60px, -7.8vw, -112px)',
                  left: 'clamp(-50px, -6.9vw, -99px)',
                  background:
                    'linear-gradient(109deg, rgba(21, 90, 209, 0.64) 0%, rgba(0, 122, 255, 0.16) 100%)',
                  backdropFilter: 'blur(50px)',
                }}
                animate={{
                  y: [0, -14, 0],
                  scale: [1, 1.08, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 3.5,
                  repeat: 2,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              />

              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  width: 'clamp(120px, 17.57vw, 253px)',
                  height: 'clamp(120px, 17.57vw, 253px)',
                  bottom: 'clamp(-160px, -23.3vw, -336px)',
                  right: 'clamp(-160px, -23.3vw, -336px)',
                  background:
                    'linear-gradient(109deg, rgba(0, 217, 165, 0.64) 0%, rgba(0, 183, 139, 0.16) 100%)',
                  border: '3px solid rgba(135, 234, 151, 0.80)',
                  backdropFilter: 'blur(50px)',
                  transform: 'rotate(-90deg)',
                }}
                animate={{
                  y: [0, 16, 0],
                  scale: [1, 1.06, 1],
                  opacity: [0.6, 0.95, 0.6],
                }}
                transition={{
                  duration: 4.5,
                  repeat: 2,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              />

              <motion.div
                className="relative w-full"
                style={{
                  background: 'linear-gradient(40deg, #155AD1, #00FFC2)',
                  borderRadius: 'clamp(12px, 1.53vw, 22px)',
                  padding: 'clamp(2px, 0.14vw, 2px)',
                }}
                whileHover={{
                  y: -6,
                  scale: 1.01,
                  boxShadow: '0 30px 70px rgba(21,90,209,0.18)',
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    borderRadius: 'clamp(12px, 1.53vw, 22px)',
                    background:
                      'linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 45%, rgba(255,255,255,0) 70%)',
                  }}
                  initial={{ x: '-130%' }}
                  whileHover={{ x: '130%' }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                />
                <div
                  className="relative bg-white text-left px-5 py-6 sm:px-8 sm:py-8 lg:px-12 xl:px-14 lg:py-10"
                  style={{ borderRadius: 'clamp(10px, 1.39vw, 20px)' }}
                >
                  <p
                    className="mt-1 text-[#111827] font-poppins font-medium not-italic leading-[1.7]"
                    style={{ fontSize: 'clamp(18px, 1.8vw, 26px)' }}
                  >
                    {data.description}
                  </p>
                  <p
                    className="text-[#111827] font-orelega font-normal not-italic leading-[1.2] mt-3 sm:mt-4"
                    style={{ fontSize: 'clamp(26px, 3.5vw, 48px)' }}
                  >
                    {data.subheadline}
                  </p>
                </div>
              </motion.div>
            </div>
          </ScrollAnimatedSection>
          <ScrollAnimatedSection
            animationType="fadeInRight"
            delay={150}
            className="w-full lg:w-[60%] flex justify-center lg:justify-end"
          >
            <MotionImage
              src={internationalIllustration}
              alt="Team collaborating around the globe"
              className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[500px] lg:max-w-none h-auto object-contain"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          </ScrollAnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default WhyComplicatedSection;
