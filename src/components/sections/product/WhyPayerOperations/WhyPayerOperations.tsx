'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { productContent } from '@/content/product';
import broSVG from '@/assets/images/bro.svg';
import chartNetworkIcon from '@/assets/icons/fi-sr-chart-network.svg';
import chartTreeIcon from '@/assets/icons/fi-sr-chart-tree.svg';
import chartSetTheoryIcon from '@/assets/icons/fi-sr-chart-set-theory.svg';

const MotionImage = motion.create(Image);

const WhyPayerOperations: React.FC = () => {
  const problems = productContent.whyPayerProblems;
  const icons = [chartNetworkIcon, chartTreeIcon, chartSetTheoryIcon];

  const textIn = {
    hidden: { opacity: 0, y: 16, filter: 'blur(10px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)' },
  };

  return (
    <section className="bg-white text-[#101010] min-h-svh flex flex-col justify-center">
      <div className="mx-auto pt-8 sm:pt-10 md:pt-12 lg:pt-8 pb-14 sm:pb-16 md:pb-16 lg:pb-14 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[120px]">
        <article className="bg-[#f0f6fe] border border-[rgba(105,120,255,0.47)] rounded-[20px] sm:rounded-[30px] lg:rounded-[40px] w-full relative overflow-hidden mb-8 sm:mb-10 lg:mb-6">
          <div className="lg:hidden flex flex-col p-8 sm:p-8 md:p-10">
            <motion.h2
              variants={textIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="text-[40px] sm:text-[48px] md:text-[48px] leading-tight font-normal text-[#1E367D] font-orelega whitespace-pre-line"
            >
              {productContent.whyPayerOperations.title}
            </motion.h2>
            <motion.p
              variants={textIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="mt-3 sm:mt-4 md:mt-5 text-base sm:text-lg md:text-[19px] leading-6 sm:leading-7 md:leading-8 font-medium text-[#1E367D] font-jakarta"
            >
              {productContent.whyPayerOperations.description}
            </motion.p>
            <motion.p
              variants={textIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, delay: 0.18 }}
              className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl lg:text-[22px] xl:text-[24px] leading-6 sm:leading-7 md:leading-[28px] lg:leading-[30px] xl:leading-[32px] font-bold text-[#1E367D] font-poppins max-w-[620px]"
            >
              {productContent.whyPayerOperations.bottomDescription}
            </motion.p>
            <div className="flex justify-center mt-2 sm:mt-3">
              <MotionImage
                src={broSVG}
                alt="Data visualization illustration"
                className="h-auto object-contain"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
              />
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center gap-6 p-8 lg:py-4 lg:px-10 xl:px-12 xl:py-4 xl:gap-8">
            <div className="relative z-10 w-full max-w-[560px] flex flex-col justify-start">
              <motion.h2
                variants={textIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: 0.05 }}
                className="text-[44px] lg:text-[48px] leading-tight font-normal text-[#1E367D] font-orelega whitespace-pre-line"
              >
                {productContent.whyPayerOperations.title}
              </motion.h2>
              <motion.p
                variants={textIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: 0.12 }}
                className="mt-5 text-[20px] lg:text-[24px] leading-[28px] font-medium text-[#1E367D] font-jakarta max-w-[460px]"
              >
                {productContent.whyPayerOperations.description}
              </motion.p>
              <motion.p
                variants={textIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.85, delay: 0.18 }}
                className="mt-5 text-[18px] lg:text-[22px] xl:text-[24px] leading-6 sm:leading-7 md:leading-[28px] lg:leading-[30px] xl:leading-[32px] font-bold text-[#1E367D] font-poppins max-w-[460px]"
              >
                {productContent.whyPayerOperations.bottomDescription}
              </motion.p>
            </div>
            <figure className="relative z-0 pointer-events-none w-full max-w-[420px] lg:max-w-[460px] xl:max-w-[500px]">
              <MotionImage
                src={broSVG}
                alt="Data visualization illustration with characters and charts"
                className="w-full h-auto object-contain"
                initial={{ opacity: 0, y: 22, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.95, delay: 0.15, ease: 'easeOut' }}
              />
            </figure>
          </div>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {problems.map((problem, index) => (
            <motion.article
              key={problem.id}
              className="bg-[#fff] rounded-[14px] sm:rounded-[18px] px-4 sm:px-5 py-4 sm:py-5 flex flex-col gap-2.5 sm:gap-3 shadow-lg w-full min-w-0"
              initial={{
                opacity: 0,
                rotateY: -90,
                transformPerspective: 1000,
                scale: 0.98,
              }}
              whileInView={{
                opacity: 1,
                rotateY: 0,
                scale: 1,
                transition: {
                  duration: 0.85,
                  delay: index * 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                },
              }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{
                scale: 1.03,
                rotateY: 5,
                transition: { duration: 0.3, ease: 'easeOut' },
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex items-start gap-6 py-2">
                <Image
                  src={icons[index]}
                  alt={problem.title}
                  className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0"
                />
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="text-lg sm:text-xl leading-tight font-bold font-jakarta">
                    {problem.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-5 sm:leading-6 font-normal font-jakarta">
                    {problem.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyPayerOperations;
