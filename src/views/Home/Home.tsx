'use client';

import React, { lazy, Suspense } from 'react';
import TrulogikApproach from '@/components/sections/product/TrulogikApproach';
import ReadyToCta from '@/components/shared/ReadyToCta';
import ScrollAnimatedSection from '@/components/common/ScrollAnimatedSection';
import HomeHero from '@/components/sections/hero/HomeHero/HomeHero';
import { useFullPageScroll } from '@/hooks/useFullPageScroll';
import { homeContent } from '@/content/home';
import ladderImage from '@/assets/images/ladder.png';

const FeatureCards = lazy(() =>
  import('@/components/sections/product/FeatureCards').catch(() => {
    window.location.reload();
    return new Promise(() => {});
  })
);

const Home: React.FC = () => {
  const { ref } = useFullPageScroll(4);

  return (
    <>
      <div ref={ref(0)} className="snap-section">
        <HomeHero />
      </div>
      <div ref={ref(1)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={0}>
          <Suspense
            fallback={
              <div
                className="min-h-[380px] sm:min-h-[440px] md:min-h-[480px] w-full"
                aria-hidden
              />
            }
          >
            <FeatureCards />
          </Suspense>
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(2)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={300}>
          <TrulogikApproach />
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(3)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={400}>
          <ReadyToCta
            heading={
              <>
                Ready to make <br />
                <span className="text-[#155AD1]">healthcare operations</span>
                <br />
                more cost-efficient?
              </>
            }
            description={homeContent.readyToMakeChange.description}
            ctaLabel={homeContent.readyToMakeChange.cta}
            image={ladderImage}
            imageAlt="Team collaboration and growth"
          />
        </ScrollAnimatedSection>
      </div>
    </>
  );
};

export default Home;
