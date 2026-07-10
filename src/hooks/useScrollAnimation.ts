import { useEffect, useRef, useState, useCallback } from 'react';
import type { UseScrollAnimationOptions } from '@/types/hooks';
import { SCROLL_ANIMATION_DEFAULTS } from '@/constants';

export const useScrollAnimation = (options: UseScrollAnimationOptions = {}) => {
  const {
    threshold = SCROLL_ANIMATION_DEFAULTS.THRESHOLD,
    rootMargin = SCROLL_ANIMATION_DEFAULTS.ROOT_MARGIN,
    triggerOnce = SCROLL_ANIMATION_DEFAULTS.TRIGGER_ONCE,
  } = options;

  const elementRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasAnimatedRef = useRef(false);

  const setElementRef = useCallback(
    (element: HTMLElement | null) => {
      if (elementRef.current && observerRef.current) {
        observerRef.current.unobserve(elementRef.current);
      }

      elementRef.current = element;

      if (!element) return;

      const checkInitialVisibility = () => {
        const rect = element.getBoundingClientRect();
        const isInitiallyVisible =
          rect.top < window.innerHeight + 100 && rect.bottom > -100;

        if (isInitiallyVisible && !hasAnimatedRef.current) {
          setIsVisible(true);
          if (triggerOnce) {
            hasAnimatedRef.current = true;
          }
        }
      };

      requestAnimationFrame(() => {
        requestAnimationFrame(checkInitialVisibility);
      });

      observerRef.current = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            setIsVisible(true);
            if (triggerOnce) {
              hasAnimatedRef.current = true;
            }
          } else if (!triggerOnce) {
            setIsVisible(false);
          }
        },
        {
          threshold,
          rootMargin,
        }
      );

      observerRef.current.observe(element);
    },
    [threshold, rootMargin, triggerOnce]
  );

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return { elementRef: setElementRef, isVisible };
};
