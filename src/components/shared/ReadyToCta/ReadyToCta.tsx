'use client';

import React from 'react';
import Image, { type StaticImageData } from 'next/image';
import { motion } from 'framer-motion';
import ContactCtaLink from '@/components/common/ContactCtaLink/ContactCtaLink';
import {
  fadeInLeft,
  fadeInBlurUp,
  fadeInSection,
  scaleInVisual,
} from '@/lib/motion';

const MotionImage = motion.create(Image);

interface ReadyToCtaProps {
  heading: React.ReactNode;
  description: string;
  ctaLabel: string;
  image: StaticImageData;
  imageAlt: string;
}

const ReadyToCta: React.FC<ReadyToCtaProps> = ({
  heading,
  description,
  ctaLabel,
  image,
  imageAlt,
}) => {
  return (
    <motion.section
      className="bg-[#D9F3FA] min-h-svh flex flex-col justify-center"
      {...fadeInSection}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 py-12 sm:py-14 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-10">
          <div className="flex w-full lg:w-[52%] flex-col gap-5 text-left">
            <motion.h2
              className="font-poppins font-bold text-[#111827] leading-[1.15]"
              style={{ fontSize: 'clamp(28px, 3.33vw, 48px)' }}
              {...fadeInLeft}
            >
              {heading}
            </motion.h2>
            <motion.p
              className="font-poppins font-normal text-[#111827] leading-[1.7]"
              style={{ fontSize: 'clamp(18px, 1.8vw, 26px)' }}
              {...fadeInBlurUp}
            >
              {description}
            </motion.p>
            <ContactCtaLink className="self-start w-fit" aria-label={ctaLabel}>
              {ctaLabel}
            </ContactCtaLink>
          </div>

          <div className="w-full max-w-[340px] sm:max-w-[420px] md:max-w-[500px] mx-auto lg:mx-0 lg:w-[44%] flex-shrink-0 flex items-center justify-center">
            <MotionImage
              src={image}
              alt={imageAlt}
              className="w-full h-auto object-contain"
              {...scaleInVisual}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ReadyToCta;
