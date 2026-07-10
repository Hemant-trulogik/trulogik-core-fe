import { useEffect, useRef } from 'react';

// How long to block new navigations after one fires.
// Covers the smooth-scroll animation (~450ms) plus the trackpad
// momentum tail that follows a swipe on macOS.
const WHEEL_LOCK_MS = 900;

// Keyboard navigation is not subject to momentum, so a shorter
// lock keeps arrow/page-key scrolling feeling snappy.
const KEY_LOCK_MS = 300;

// Minimum |deltaY| to treat as intentional — filters micro-jitter.
const MIN_DELTA = 10;

export function useFullPageScroll(sectionCount: number) {
  const sectionRefs = useRef<(HTMLElement | null)[]>(
    Array(sectionCount).fill(null)
  );
  const currentIdx = useRef(0);
  const isLocked = useRef(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (footer) footer.style.minHeight = 'calc(100svh - 60px)';
    return () => {
      if (footer) footer.style.minHeight = '';
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    const scrollTo = (index: number) => {
      currentIdx.current = index;
      const target =
        index === sectionCount
          ? document.getElementById('site-footer')
          : sectionRefs.current[index];
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const navigate = (direction: 1 | -1, lockMs: number) => {
      if (isLocked.current) return;

      const next = currentIdx.current + direction;
      if (next < 0 || next > sectionCount) return;

      isLocked.current = true;
      scrollTo(next);

      if (lockTimer.current) clearTimeout(lockTimer.current);
      lockTimer.current = setTimeout(() => {
        if (!mounted) return;
        isLocked.current = false;
      }, lockMs);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isLocked.current) return;
      if (Math.abs(e.deltaY) < MIN_DELTA) return;
      navigate(e.deltaY > 0 ? 1 : -1, WHEEL_LOCK_MS);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const downKeys = ['ArrowDown', 'PageDown', ' '];
      const upKeys = ['ArrowUp', 'PageUp'];
      if (!downKeys.includes(e.key) && !upKeys.includes(e.key)) return;
      const t = e.target as HTMLElement;
      if (
        t instanceof HTMLInputElement ||
        t instanceof HTMLTextAreaElement ||
        t instanceof HTMLSelectElement ||
        t.isContentEditable
      )
        return;
      e.preventDefault();
      navigate(downKeys.includes(e.key) ? 1 : -1, KEY_LOCK_MS);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      mounted = false;
      if (lockTimer.current) clearTimeout(lockTimer.current);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sectionCount]);

  const ref = (i: number) => (el: HTMLElement | null) => {
    sectionRefs.current[i] = el;
  };

  return { ref };
}
