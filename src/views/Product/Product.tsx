'use client';

import React, { lazy, Suspense } from 'react';
import WhyPayerOperations from '@/components/sections/product/WhyPayerOperations';
import OperationsCarousel from '@/components/sections/product/WeAreHereToHelp/OperationsCarousel';
import ReadyToCta from '@/components/shared/ReadyToCta';
import ScrollAnimatedSection from '@/components/common/ScrollAnimatedSection';
import { useFullPageScroll } from '@/hooks/useFullPageScroll';
import readyImg from '@/assets/images/readyIllustration.png';

const Hero = lazy(() =>
  import('@/components/sections/hero/Hero').catch(() => {
    window.location.reload();
    return new Promise(() => {});
  })
);

const Product: React.FC = () => {
  const { ref } = useFullPageScroll(4);

  return (
    <>
      <div ref={ref(0)} className="snap-section">
        <Suspense
          fallback={<div className="min-h-svh w-full bg-white" aria-hidden />}
        >
          <Hero />
        </Suspense>
      </div>
      <div ref={ref(1)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={0}>
          <WhyPayerOperations />
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(2)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={150}>
          <OperationsCarousel />
        </ScrollAnimatedSection>
      </div>
      <div ref={ref(3)} className="snap-section">
        <ScrollAnimatedSection animationType="fadeInUp" delay={250}>
          <ReadyToCta
            heading={
              <>
                Ready to improve{' '}
                <span className="text-[#155AD1]">payer operations</span> with
                trusted accuracy?
              </>
            }
            description="Partner with Trulogik to improve decision accuracy, reduce manual effort, and streamline workflows with secure, compliant, and explainable AI."
            ctaLabel="Contact Us"
            image={readyImg}
            imageAlt="Doctor with healthcare icons illustration"
          />
        </ScrollAnimatedSection>
      </div>
    </>
  );
};

export default Product;
