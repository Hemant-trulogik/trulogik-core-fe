'use client';

import React from 'react';
import Image, { type StaticImageData } from 'next/image';
import { motion } from 'framer-motion';
import { aboutContent } from '@/content/about';
import InnovationIcon from '@/assets/icons/Innovation.png';
import ImpactIcon from '@/assets/icons/Impact.png';
import IntegrityIcon from '@/assets/icons/Integrity.png';
import InclusionIcon from '@/assets/icons/Inclusion.png';
import aboutusvalue from '@/assets/images/aboutusvalue.png';

const MotionImage = motion.create(Image);

type CoreValue = {
  id: number;
  title: string;
  description: string;
  icon: string;
  order: number;
};

const iconMap: Record<string, StaticImageData> = {
  Innovation: InnovationIcon,
  Impact: ImpactIcon,
  Integrity: IntegrityIcon,
  Inclusion: InclusionIcon,
};

const ease = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];
const vp = { once: true, margin: '-60px' as const };

const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const round = (n: number) => Math.round(n * 100) / 100;

const floatingElements = Array.from({ length: 3 }, (_, i) => ({
  id: i,
  size: round(60 + seededRandom(i * 1.9) * 80),
  left: round(10 + seededRandom(i * 2.5) * 80),
  top: round(15 + seededRandom(i * 3.3) * 70),
  duration: round(10 + seededRandom(i * 4.1) * 8),
  delay: round(seededRandom(i * 5.6) * 3),
}));

const AboutCoreValues: React.FC = () => {
  const values = [...(aboutContent.aboutUsCoreValues as CoreValue[])].sort(
    (a, b) => a.order - b.order
  );

  return (
    <section className="w-full bg-[#f0f6fe] relative overflow-hidden min-h-svh flex flex-col justify-start">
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

      <div className="relative z-10 mx-auto max-w-[1280px] w-full px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 pt-14 sm:pt-10 md:pt-12 lg:pt-2 pb-8 sm:pb-10 md:pb-12 lg:pb-16">
        <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 mb-6">
          <div className="w-full md:w-[44%] lg:w-[42%] flex-shrink-0 text-left">
            <motion.h2
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={vp}
              transition={{ duration: 0.7, ease }}
              className="font-poppins font-bold text-[#0D1B4B] leading-tight"
              style={{ fontSize: 'clamp(24px, 3vw, 42px)' }}
            >
              Core Values
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={vp}
              transition={{ duration: 0.5, delay: 0.2, ease }}
              className="mt-2 h-[3px] w-14 rounded-full bg-[#00C9A7] origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={vp}
              transition={{ duration: 0.6, delay: 0.28, ease }}
              className="mt-2 sm:mt-3 font-poppins font-normal text-[#374151] leading-[1.7]"
              style={{ fontSize: 'clamp(14px, 1.4vw, 22px)' }}
            >
              The <span className="font-bold">&apos;4-I&apos;</span>s that shape how we
              build, partner, and grow.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={vp}
            transition={{ duration: 0.75, delay: 0.15, ease }}
            className="w-full max-w-[380px] sm:max-w-[500px] md:max-w-none md:flex-1 mx-auto md:mx-0"
          >
            <Image
              src={aboutusvalue}
              alt="Team collaboration illustration"
              className="w-full h-auto object-contain max-h-[280px] sm:max-h-[240px] md:max-h-[320px]"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.id}
              initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={vp}
              transition={{ duration: 0.65, delay: index * 0.13, ease }}
              whileHover={{
                y: -5,
                boxShadow: '0 12px 32px rgba(21,90,209,0.13)',
                transition: { duration: 0.22 },
              }}
              className="bg-white rounded-2xl border border-[#A8C4EE] p-4 sm:p-5 md:p-6 lg:p-8 flex items-center gap-4 sm:gap-5 md:gap-6"
            >
              <MotionImage
                src={iconMap[value.icon]}
                alt={`${value.icon} icon`}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={vp}
                transition={{
                  duration: 0.45,
                  delay: index * 0.13 + 0.2,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain"
              />

              <div className="flex flex-col gap-1.5">
                <motion.h3
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={vp}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.13 + 0.27,
                    ease,
                  }}
                  className="font-poppins font-bold text-[#1B3461] leading-tight"
                  style={{ fontSize: 'clamp(16px, 1.7vw, 24px)' }}
                >
                  {value.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={vp}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.13 + 0.35,
                    ease,
                  }}
                  className="font-poppins font-normal text-[#1B3461] leading-[1.7]"
                  style={{ fontSize: 'clamp(12px, 1.6vw, 18px)' }}
                >
                  {value.description}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutCoreValues;
