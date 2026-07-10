'use client';

import React, { useState, useEffect } from 'react';
import DataFlowSVG from './DataFlowSVG';
import { HOME_HERO } from '@/constants';

const HomeHero: React.FC = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const full = HOME_HERO.PHRASES[phraseIndex] ?? '';
    const isComplete = displayText === full;
    const isEmpty = displayText === '';

    const delay =
      !isDeleting && isComplete
        ? HOME_HERO.PAUSE_COMPLETE
        : isDeleting && isEmpty
          ? HOME_HERO.PAUSE_DELETED
          : isDeleting
            ? HOME_HERO.DELETING_SPEED
            : HOME_HERO.TYPING_SPEED;

    const t = window.setTimeout(() => {
      if (!isDeleting && !isComplete) {
        setDisplayText(full.slice(0, displayText.length + 1));
      } else if (!isDeleting && isComplete) {
        setIsDeleting(true);
      } else if (isDeleting && !isEmpty) {
        setDisplayText(full.slice(0, displayText.length - 1));
      } else {
        setIsDeleting(false);
        setPhraseIndex((i) => (i + 1) % HOME_HERO.PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(t);
  }, [displayText, isDeleting, phraseIndex]);

  return (
    <section className="relative w-full min-h-svh bg-black overflow-hidden flex items-center">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(0,255,194,0.065) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 68% 50%, rgba(54,98,227,0.055) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 pt-20 pb-12 lg:pb-16 flex flex-col lg:flex-row items-center gap-10 lg:gap-10">
        <div className="w-full lg:w-[52%] text-center lg:text-left">
          <div className="mb-3 sm:mb-4 lg:mb-5">
            <div
              style={{
                fontFamily: '"Orelega One", serif',
                color: '#00FFC2',
                fontSize: 'clamp(28px, 4.2vw, 56px)',
                lineHeight: 1.15,
                fontWeight: 400,
                minHeight: '1.15em',
              }}
            >
              {displayText}
              <span className="hero-cursor">|</span>
            </div>
          </div>

          <h1
            className="font-poppins text-white font-semibold mb-4 sm:mb-5"
            style={{
              fontSize: 'clamp(30px, 3vw, 46px)',
              lineHeight: 1.15,
            }}
          >
            The Intelligence Layer
            <br />
            for Payer Operations.
          </h1>

          <p
            className="font-poppins text-[#00FFC2] leading-[1.65] max-w-[480px] mx-auto lg:mx-0"
            style={{ fontSize: 'clamp(16px, 1.45vw, 19px)' }}
          >
            Unifying data, decisions, and outcomes
            <br className="hidden sm:block" /> across the enterprise.
          </p>
        </div>

        <div className="w-full max-w-[360px] sm:max-w-[460px] md:max-w-[500px] mx-auto lg:mx-0 lg:w-[44%] lg:max-w-none flex-shrink-0">
          <DataFlowSVG />
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
