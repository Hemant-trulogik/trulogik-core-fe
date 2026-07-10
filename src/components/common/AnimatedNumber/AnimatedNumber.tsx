'use client';

import React, { useEffect, useState } from 'react';
import { useSpring, useTransform, useMotionValueEvent } from 'framer-motion';

const AnimatedNumber: React.FC<{ value: number; duration?: number }> = ({
  value,
  duration = 2,
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  const stiffness = Math.max(20, 100 / duration);
  const damping = Math.max(20, 40 / duration);

  const spring = useSpring(0, {
    stiffness,
    damping,
  });

  const display = useTransform(spring, (current) => Math.round(current));

  useMotionValueEvent(display, 'change', (latest) => {
    setDisplayValue(latest);
  });

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <span>{displayValue}</span>;
};

export default AnimatedNumber;
