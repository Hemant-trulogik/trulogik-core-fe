'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import approachImg from '@/assets/images/trulogikApproach.png';

const TrulogikApproach: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const hidden = {
    opacity: 0,
    y: prefersReducedMotion ? 0 : 22,
    filter: prefersReducedMotion ? 'blur(0px)' : 'blur(8px)',
  };
  const show = { opacity: 1, y: 0, filter: 'blur(0px)' };
  const vp = { once: true, margin: '-80px' as const };
  const ease = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

  return (
    <section
      className="w-full min-h-svh flex flex-col justify-center bg-white"
      aria-labelledby="trulogik-approach-title"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 py-12 sm:py-14 md:py-16 lg:py-20">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
          <div className="w-full lg:w-[52%] text-left">
            <motion.h2
              id="trulogik-approach-title"
              initial={hidden}
              whileInView={show}
              viewport={vp}
              transition={{ duration: 0.65, delay: 0.12, ease }}
              className="font-orelega leading-[1.1] text-[#111827]"
              style={{ fontSize: 'clamp(30px, 3.8vw, 56px)' }}
            >
              Combining <span className="text-[#155AD1]">AI</span> &amp;{' '}
              <span className="text-[#155AD1]">domain expertise</span> to
              transform payer operations
            </motion.h2>

            <motion.p
              initial={hidden}
              whileInView={show}
              viewport={vp}
              transition={{ duration: 0.65, delay: 0.3, ease }}
              className="mt-5 sm:mt-6 font-poppins font-medium leading-[1.75] text-[#374151]"
              style={{ fontSize: 'clamp(18px, 1.6vw, 24px)' }}
            >
              Our products automate the complex workflows that slow payer teams
              down - in Pharmacy, Claims Operations and Prior Auth - so your
              teams can focus on decisions that matter.
            </motion.p>
          </div>

          <motion.div
            initial={{
              opacity: 0,
              x: prefersReducedMotion ? 0 : 30,
              scale: prefersReducedMotion ? 1 : 0.97,
            }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={vp}
            transition={{ duration: 0.72, delay: 0.18, ease }}
            className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[500px] mx-auto lg:mx-0 lg:w-[44%] flex-shrink-0"
          >
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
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
            >
              <Image
                src={approachImg}
                alt="Trulogik Approach illustration"
                className="w-full h-auto object-contain"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrulogikApproach;
