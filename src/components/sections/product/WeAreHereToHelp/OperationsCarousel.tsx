'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

import claimsCard from '@/assets/images/claimFrame.png';
import pharmacyCard from '@/assets/images/Pharmacy.png';
import utilizationCard from '@/assets/images/Utilization.png';
import memberCard from '@/assets/images/Member.png';
import providerCard from '@/assets/images/Provider.png';

const cardImages = [
  claimsCard,
  pharmacyCard,
  utilizationCard,
  memberCard,
  providerCard,
];

const duplicatedCards = [...cardImages, ...cardImages];

const OperationsCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLUListElement>(null);
  const ease = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];
  const vp = { once: true, margin: '-80px' as const };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleResize = () => {
      el.style.animation = 'none';
      void el.offsetHeight;
      el.style.animation = '';
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="min-h-svh bg-white flex flex-col justify-center">
      <div className="mx-auto max-w-[1280px] w-full px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 pt-4 pb-12">
        <div className="flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={vp}
            transition={{ duration: 0.65, delay: 0.12, ease }}
            className="font-orelega font-normal leading-[1] text-[#111827]"
            style={{ fontSize: 'clamp(32px, 3.2vw, 50px)' }}
          >
            Unlock <span className="text-[#155AD1]">faster</span> Payer
            operations across <span className="text-[#155AD1]"> workflows</span>
          </motion.h2>
        </div>
      </div>

      <motion.div
        className="w-full pb-12 sm:pb-14 md:pb-16 lg:pb-20"
        initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.1, ease, delay: 0.2 }}
      >
        <div className="operations-scroll-container pl-3 xs:pl-4 sm:pl-5 md:pl-6 lg:pl-8 xl:pl-12 2xl:pl-[40px]">
          <ul ref={scrollRef} className="operations-scroll-content list-none">
            {duplicatedCards.map((cardSrc, index) => (
              <li
                key={index}
                className="flex-shrink-0 w-[260px] xs:w-[300px] sm:w-[260px] md:w-[340px] lg:w-[380px] xl:w-[380px] 2xl:w-[420px] mr-2.5 xs:mr-3 sm:mr-4 md:mr-5 lg:mr-6 xl:mr-8 2xl:mr-[40px] overflow-hidden list-none"
              >
                <Image
                  src={cardSrc}
                  alt={`Product card ${(index % cardImages.length) + 1}`}
                  className="w-full h-auto object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
};

export default OperationsCarousel;
