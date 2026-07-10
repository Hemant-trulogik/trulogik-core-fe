'use client';

import React, { lazy, Suspense } from 'react';
import StorytellingSection from '@/components/shared/StorytellingSection';
import ReadyToCta from '@/components/shared/ReadyToCta';
import ScrollAnimatedSection from '@/components/common/ScrollAnimatedSection/ScrollAnimatedSection';
import { useFullPageScroll } from '@/hooks/useFullPageScroll';
import { aboutContent } from '@/content/about';
import readyImage from '@/assets/images/Ready.png';

const WhyComplicatedBanner = lazy(
  () => import('@/components/sections/about/WhyComplicatedSection/WhyComplicatedBanner')
);
const WhyComplicatedSection = lazy(
  () => import('@/components/sections/about/WhyComplicatedSection')
);
const WhyComplicatedBottom = lazy(
  () => import('@/components/sections/about/WhyComplicatedSection/WhyComplicatedBottom')
);
const OurPhilosophy = lazy(() => import('@/components/sections/about/OurPhilosophy'));
const AboutCoreValues = lazy(() => import('@/components/sections/about/AboutCoreValues'));

const AboutUsPage: React.FC = () => {
  const { ref } = useFullPageScroll(7);

  return (
    <>
      <div ref={ref(0)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={0}>
          <StorytellingSection />
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(1)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={0}>
          <Suspense fallback={null}>
            <WhyComplicatedBanner />
          </Suspense>
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(2)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={0}>
          <Suspense fallback={null}>
            <WhyComplicatedSection />
          </Suspense>
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(3)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={0}>
          <Suspense fallback={null}>
            <WhyComplicatedBottom />
          </Suspense>
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(4)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={0}>
          <Suspense fallback={null}>
            <OurPhilosophy />
          </Suspense>
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(5)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={0}>
          <Suspense fallback={null}>
            <AboutCoreValues />
          </Suspense>
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(6)} className="snap-section bg-[#D9F3FA]">
        <ScrollAnimatedSection animationType="fadeInUp" delay={0}>
          <ReadyToCta
            heading={
              <>
                Ready to simplify{' '}
                <span className="text-[#155AD1]"> payer operations</span>?
              </>
            }
            description={aboutContent.readyToNavigate.description}
            ctaLabel={aboutContent.readyToNavigate.cta}
            image={readyImage}
            imageAlt="Doctor with healthcare icons illustration"
          />
        </ScrollAnimatedSection>
      </div>
    </>
  );
};

export default AboutUsPage;
