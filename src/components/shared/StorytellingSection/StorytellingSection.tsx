'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { aboutContent } from '@/content/about';
import mapImage from '@/assets/images/map.png';

const MotionImage = motion.create(Image);

const StorytellingSection: React.FC = () => {
  const { eyebrow, headline, body } = aboutContent.gpsSection;

  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  const round = (n: number) => Math.round(n * 100) / 100;

  const floatingElements = useMemo(
    () =>
      Array.from({ length: 3 }, (_, i) => ({
        id: i,
        size: round(60 + seededRandom(i * 1.9) * 80),
        left: round(10 + seededRandom(i * 2.5) * 80),
        top: round(15 + seededRandom(i * 3.3) * 70),
        duration: round(10 + seededRandom(i * 4.1) * 8),
        delay: round(seededRandom(i * 5.6) * 3),
      })),
    []
  );

  return (
    <section className="w-full bg-white relative overflow-hidden min-h-svh flex flex-col justify-center">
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

      {floatingElements.map((elem) => (
        <motion.div
          key={elem.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: elem.size,
            height: elem.size,
            left: `${elem.left}%`,
            top: `${elem.top}%`,
            background:
              elem.id === 0
                ? 'radial-gradient(circle, rgba(30,54,125,0.05) 0%, transparent 70%)'
                : elem.id === 1
                  ? 'radial-gradient(circle, rgba(54,98,227,0.04) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(0,217,165,0.03) 0%, transparent 70%)',
            filter: 'blur(35px)',
          }}
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: elem.duration,
            repeat: Infinity,
            delay: elem.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="mx-auto max-w-[1280px] w-full relative z-10 px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 py-12 sm:py-14 md:py-16 lg:py-20 flex flex-col items-center gap-10 lg:flex-row lg:gap-10">
        <div className="w-full lg:w-[52%] min-w-0 text-left">
          <p
            className="mb-2 sm:mb-3 text-left text-[#3662E3] font-poppins font-semibold not-italic leading-snug"
            style={{ fontSize: 'clamp(16px, 1.6vw, 22px)' }}
          >
            {eyebrow}
          </p>
          <h1
            className="mb-4 sm:mb-5 md:mb-6 text-left text-[#1E367D] font-orelega font-normal not-italic leading-[1.2]"
            style={{ fontSize: 'clamp(34px, 4.2vw, 60px)' }}
          >
            {headline}
          </h1>
          <p
            className="text-left text-[#111827] font-poppins font-normal not-italic w-full leading-[1.72]"
            style={{ fontSize: 'clamp(18px, 1.8vw, 24px)' }}
          >
            {body}
          </p>
        </div>

        <motion.div
          className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[500px] mx-auto lg:mx-0 lg:w-[44%] flex-shrink-0 flex items-center justify-center relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <motion.div
            className="relative w-full"
            whileHover={{
              scale: 1.03,
              transition: { duration: 0.3, ease: 'easeOut' },
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(54,98,227,0.15) 0%, transparent 70%)',
                filter: 'blur(30px)',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5.5,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'loop',
              }}
            >
              <MotionImage
                src={mapImage}
                alt="Two people looking at a map illustration"
                className="block w-full h-auto relative z-10 drop-shadow-2xl object-contain"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default StorytellingSection;
