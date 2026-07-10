'use client';

import React from 'react';
import Image from 'next/image';
import { aboutContent } from '@/content/about';
import analyticsIllustration from '@/assets/images/Analytics.png';
import ScrollAnimatedSection from '@/components/common/ScrollAnimatedSection/ScrollAnimatedSection';
import { motion } from 'framer-motion';

const MotionImage = motion.create(Image);

const WhyComplicatedBottom: React.FC = () => {
  const data = aboutContent.aboutUsWhyComplicated;

  const bottomText = data.bottomDescription;
  const brandName = data.brandName ?? 'Trulogik';
  const brandIndex = bottomText.indexOf(brandName);
  const bottomPre =
    brandIndex !== -1 ? bottomText.slice(0, brandIndex) : bottomText;
  const bottomPost =
    brandIndex !== -1 ? bottomText.slice(brandIndex + brandName.length) : '';

  return (
    <section className="relative overflow-hidden bg-white min-h-svh flex flex-col justify-center">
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

      <div className="relative z-10 mx-auto max-w-[1280px] w-full px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 py-12 sm:py-14 md:py-16 lg:py-20">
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
                  width: 'clamp(68px, 9.51vw, 137px)',
                  height: 'clamp(68px, 9.51vw, 137px)',
                  top: 'clamp(-50px, -6.5vw, -95px)',
                  right: 'clamp(-50px, -6.5vw, -95px)',
                  background:
                    'linear-gradient(109deg, rgba(21, 90, 209, 0.64) 0%, rgba(0, 122, 255, 0.16) 100%)',
                  backdropFilter: 'blur(50px)',
                }}
                animate={{
                  y: [0, -12, 0],
                  scale: [1, 1.07, 1],
                  opacity: [0.65, 1, 0.65],
                }}
                transition={{
                  duration: 4,
                  repeat: 2,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              />

              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  width: 'clamp(85px, 11.88vw, 171px)',
                  height: 'clamp(85px, 11.88vw, 171px)',
                  bottom: 'clamp(-60px, -7.5vw, -110px)',
                  left: 'clamp(-60px, -7.5vw, -110px)',
                  background:
                    'linear-gradient(109deg, rgba(0, 217, 165, 0.64) 0%, rgba(0, 183, 139, 0.16) 100%)',
                  border: '3px solid rgba(135, 234, 151, 0.80)',
                  backdropFilter: 'blur(50px)',
                  transform: 'rotate(-90deg)',
                }}
                animate={{
                  y: [0, 18, 0],
                  scale: [1, 1.05, 1],
                  opacity: [0.55, 0.95, 0.55],
                }}
                transition={{
                  duration: 5,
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
                  {brandIndex === -1 ? (
                    <p
                      className="text-[#111827] font-orelega font-normal not-italic leading-[1.2]"
                      style={{ fontSize: 'clamp(26px, 3.5vw, 48px)' }}
                    >
                      {bottomText}
                    </p>
                  ) : (
                    <>
                      <p
                        className="font-poppins font-medium text-[#111827] leading-[1.7]"
                        style={{ fontSize: 'clamp(18px, 1.8vw, 32px)' }}
                      >
                        Today,
                      </p>
                      <p
                        className="text-[#111827] font-orelega font-normal not-italic leading-[1.2] mt-3 sm:mt-4"
                        style={{ fontSize: 'clamp(26px, 3.5vw, 42px)' }}
                      >
                        {bottomPre}
                        <span className="text-[#3662E3]">{brandName}</span>
                        {bottomPost}
                      </p>
                    </>
                  )}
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
              src={analyticsIllustration}
              alt="Analytics dashboard and healthcare team"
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

export default WhyComplicatedBottom;
