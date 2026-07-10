'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { homeContent } from '@/content/home';
import { getIconComponent } from '@/utils/featureCardIconUtils';

const FeatureCards: React.FC = () => {
  const cards = homeContent?.breakingFreeCards || [];
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="relative min-h-svh flex flex-col justify-center"
      aria-labelledby="breaking-free-heading"
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 py-12 flex flex-col items-center gap-10 sm:gap-12">
        <header className="w-full">
          <motion.h2
            id="breaking-free-heading"
            className="text-left lg:text-center font-orelega text-[32px] sm:text-[36px] md:text-[42px] lg:text-[48px] font-normal leading-tight text-[#111827]"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            AI that never sleeps.
            <br />
            <span className="text-[#155AD1]">Operations that never stop.</span>
          </motion.h2>
        </header>

        <div
          className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6"
          role="list"
          aria-label="Feature cards"
        >
          {cards.map((card, index) => {
            const IconComponent = getIconComponent(card.title);

            return (
              <motion.article
                key={card.id || index}
                role="listitem"
                className="group relative flex items-center gap-5 sm:gap-6 rounded-2xl bg-white border border-gray-100 p-5 sm:p-6 md:p-7 overflow-hidden"
                style={{ boxShadow: '0 2px 16px rgba(21, 90, 209, 0.06)' }}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                whileHover={{
                  y: -6,
                  boxShadow: '0 20px 56px rgba(21, 90, 209, 0.13)',
                  transition: { duration: 0.2, ease: 'easeOut' },
                }}
                aria-labelledby={`card-title-${index}`}
              >
                <div className="absolute left-0 inset-y-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#155AD1] to-[#93C5FD] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute -top-8 -right-8 size-28 rounded-full bg-[#155AD1] opacity-0 group-hover:opacity-[0.05] blur-2xl transition-opacity duration-300 pointer-events-none" />

                <div className="shrink-0 flex items-center justify-center rounded-xl bg-[#EEF3FC] group-hover:bg-[#DDE8F9] transition-colors duration-300 size-[72px] sm:size-20 md:size-[88px]">
                  <IconComponent className="size-11 sm:size-[52px] md:size-[60px]" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3
                    id={`card-title-${index}`}
                    className="font-bold text-[#111827] text-[15px] sm:text-lg md:text-xl font-poppins leading-snug mb-1.5 sm:mb-2"
                  >
                    {card.title}
                  </h3>
                  <p className="text-gray-500 text-sm sm:text-[15px] font-poppins leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
