'use client';

import React, { type ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface ScrollAnimatedSectionProps {
  children: ReactNode;
  animationType?: 'fadeIn' | 'fadeInUp' | 'fadeInLeft' | 'fadeInRight';
  delay?: number;
  className?: string;
}

const toKebabCase = (str: string): string => {
  return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
};

const ScrollAnimatedSection: React.FC<ScrollAnimatedSectionProps> = ({
  children,
  animationType = 'fadeInUp',
  delay = 0,
  className = '',
}) => {
  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    triggerOnce: true,
  });

  const baseClass = `scroll-animate-${toKebabCase(animationType)}`;
  const animationClass = isVisible
    ? `animate-${toKebabCase(animationType)}`
    : '';

  const style: React.CSSProperties = {
    ...(delay > 0 && isVisible ? { transitionDelay: `${delay}ms` } : {}),
  };

  return (
    <div
      ref={elementRef}
      className={`${baseClass} ${animationClass} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
};

export default ScrollAnimatedSection;
