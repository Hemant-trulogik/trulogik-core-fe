import React from 'react';
import Image from 'next/image';
import { aboutContent } from '@/content/about';
import philosophyImage from '@/assets/images/philosophy.png';
import ScrollAnimatedSection from '../../../../components/common/ScrollAnimatedSection/ScrollAnimatedSection';

const OurPhilosophy: React.FC = () => {
  const data = aboutContent.aboutUsPhilosophy;

  return (
    <section className="relative bg-white min-h-svh flex flex-col justify-center">
      <div className="mx-auto max-w-[1280px] w-full px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 py-12 sm:py-14 md:py-16 lg:py-20">
        <div className="rounded-2xl bg-[#f0f6fe] px-5 sm:px-8 md:px-10 lg:px-12 py-8 sm:py-10 md:py-12 lg:py-14">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-10">
            <ScrollAnimatedSection
              animationType="fadeInLeft"
              delay={0}
              className="w-full lg:w-[52%] min-w-0"
            >
              <div className="flex flex-col items-start text-left gap-4 sm:gap-5 md:gap-6">
                <h2
                  className="font-poppins font-bold text-[#155AD1] leading-[1.2]"
                  style={{ fontSize: 'clamp(28px, 3.5vw, 48px)' }}
                >
                  {data.title}
                </h2>
                <p
                  className="font-poppins font-medium text-[#111827] leading-[1.72]"
                  style={{ fontSize: 'clamp(18px, 1.8vw, 26px)' }}
                >
                  {data.description}
                </p>
              </div>
            </ScrollAnimatedSection>

            <ScrollAnimatedSection
              animationType="fadeInRight"
              delay={200}
              className="w-full max-w-[280px] sm:max-w-[380px] md:max-w-[460px] mx-auto lg:mx-0 lg:w-[44%] flex-shrink-0 flex justify-center lg:justify-end"
            >
              <Image
                src={philosophyImage}
                alt="Our philosophy illustration"
                className="w-full h-auto object-contain"
              />
            </ScrollAnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPhilosophy;
