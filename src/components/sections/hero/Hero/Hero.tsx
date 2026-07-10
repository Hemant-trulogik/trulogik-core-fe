'use client';

import React from 'react';
import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';
import AnimatedNumber from '../../../common/AnimatedNumber';
import { productContent } from '@/content/product';
import ellipseLeft from '@/assets/icons/Ellipse 3.png';
import ellipseRight from '@/assets/icons/Ellipse 1.png';
import cityImage from '@/assets/images/buildings.png';

const Hero: React.FC = () => {
  const subheadlineParts = productContent.hero.subheadline.split(
    'without replacing your systems'
  );

  const headlineLines = productContent.hero.headline
    .replace(/\r\n/g, '\n')
    .replace(/\\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 18, rotateX: 25 },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: 'spring', stiffness: 260, damping: 20 },
    },
  };

  const headlineContainerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.02,
        delayChildren: 0.15,
      },
    },
  };

  return (
    <section className="relative bg-white text-gray-900 pt-12 pb-[180px] sm:pt-16 sm:pb-[220px] md:pt-20 md:pb-[280px] lg:pt-24 lg:pb-[340px] xl:pt-8 xl:pb-[400px] overflow-hidden flex items-start min-h-svh">
      <motion.div
        className="absolute z-0 hidden md:block w-[60px] h-[60px] lg:w-[84px] lg:h-[84px]"
        style={{ left: '-20px', top: '50px' }}
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <Image src={ellipseLeft} alt="" aria-hidden="true" fill className="object-contain" />
      </motion.div>
      <motion.div
        className="absolute z-0 hidden md:block w-[180px] h-[180px] lg:w-[240px] lg:h-[240px] xl:w-[309px] xl:h-[309px]"
        style={{ right: '-80px', top: '28%' }}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.05 }}
      >
        <Image src={ellipseRight} alt="" aria-hidden="true" fill className="object-contain" />
      </motion.div>

      <header className="relative z-10 w-full px-4 sm:px-6 md:px-12 lg:px-[100px] mt-4 sm:mt-4 md:mt-[4px] mb-12 xl:mb-12 flex flex-col items-center justify-start">
        <div className="w-full flex flex-col items-start">
          <motion.h1
            className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] font-medium leading-[30px] sm:leading-[36px] md:leading-[42px] lg:leading-[48px] text-[#111827] text-center w-full font-poppins whitespace-pre-line"
            style={{ transformStyle: 'preserve-3d' }}
            variants={headlineContainerVariants}
            initial="hidden"
            animate="show"
          >
            {headlineLines.map((line, lineIdx) => (
              <span key={`${line}-${lineIdx}`} className="block">
                {line.split('').map((char, charIdx) => (
                  <motion.span
                    key={`${char}-${charIdx}-${lineIdx}`}
                    variants={letterVariants}
                    style={{ display: 'inline-block' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>
        </div>

        <div className="w-full flex flex-col items-start">
          <motion.div
            className="text-[60px] sm:text-[80px] md:text-[100px] lg:text-[120px] leading-tight sm:leading-normal font-normal text-gray-900 text-center w-full font-orelega"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <AnimatedNumber value={40} duration={2} />% -{' '}
            <AnimatedNumber value={50} duration={2.5} />%
          </motion.div>
        </div>

        <div className="flex flex-col font-medium text-base sm:text-lg md:text-xl lg:text-[24px] leading-6 sm:leading-7 md:leading-8 text-gray-700 text-center whitespace-normal sm:whitespace-nowrap font-poppins">
          <motion.p
            className="mb-0"
            initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
          >
            {subheadlineParts[0]?.trim()}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.75, delay: 0.28, ease: 'easeOut' }}
          >
            without replacing your systems
          </motion.p>
        </div>
      </header>

      <div
        className="absolute bottom-[40px] sm:bottom-[50px] md:bottom-[60px] z-[15] w-screen"
        style={{
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        <motion.div
          className="relative w-full h-[150px] sm:h-[200px] md:h-[250px] lg:h-[350px]"
          initial={{ opacity: 0, y: 22, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
        >
          <Image
            src={cityImage}
            alt="Feature visualization"
            fill
            className="object-cover object-center"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
