'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FEATURE_ICON_COLORS,
  DOMAIN_TUNED_ICON,
  UNIFIED_PAYER_ICON,
  WORKFLOW_ICON,
  OUTCOMES_ICON,
} from '@/constants/featureIcons';

const { BLUE, BLUE_PALE, BG } = FEATURE_ICON_COLORS;

export const DomainTunedIcon: React.FC<{ className?: string }> = ({
  className,
}) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((n) => (n + 1) % 6),
      DOMAIN_TUNED_ICON.INTERVAL
    );
    return () => clearInterval(id);
  }, []);

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {DOMAIN_TUNED_ICON.OUTER_NODES.map((n, i) => (
        <motion.line
          key={i}
          x1={50}
          y1={50}
          x2={n.x}
          y2={n.y}
          initial={{ stroke: '#E2E8F0', strokeWidth: 1.5 }}
          animate={{
            stroke: i === active ? BLUE : '#E2E8F0',
            strokeWidth: i === active ? 2.5 : 1.5,
          }}
          transition={{ duration: 0.2 }}
        />
      ))}
      {DOMAIN_TUNED_ICON.OUTER_NODES.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={7}
          strokeWidth={1.5}
          animate={{
            fill: i === active ? BLUE : BG,
            stroke: i === active ? BLUE : BLUE_PALE,
            scale: i === active ? 1.25 : 1,
          }}
          transition={{ duration: 0.2 }}
        />
      ))}
      <motion.circle
        cx={50}
        cy={50}
        r={14}
        fill={BLUE}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx={50} cy={50} r={5} fill="white" />
    </svg>
  );
};

export const UnifiedPayerIcon: React.FC<{ className?: string }> = ({
  className,
}) => {
  const { SOURCE_YS, MX, MY } = UNIFIED_PAYER_ICON;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {SOURCE_YS.map((y, i) => (
        <line
          key={i}
          x1={12}
          y1={y}
          x2={MX}
          y2={MY}
          stroke="#E2E8F0"
          strokeWidth={2}
        />
      ))}
      <line x1={MX} y1={MY} x2={88} y2={MY} stroke="#E2E8F0" strokeWidth={2} />

      {SOURCE_YS.map((y, i) => (
        <motion.circle
          key={i}
          r={4}
          fill={BLUE}
          animate={{ cx: [12, MX - 8], cy: [y, MY], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            delay: i * 0.32,
            ease: 'easeInOut',
          }}
        />
      ))}

      <motion.circle
        r={4}
        fill={BLUE}
        animate={{ cx: [MX + 8, 88], cy: [MY, MY], opacity: [0, 1, 1, 0] }}
        transition={{
          duration: 0.9,
          repeat: Infinity,
          delay: 1.1,
          ease: 'easeInOut',
        }}
      />

      {SOURCE_YS.map((y, i) => (
        <circle
          key={i}
          cx={12}
          cy={y}
          r={5}
          fill={BG}
          stroke={BLUE_PALE}
          strokeWidth={1.5}
        />
      ))}

      <motion.circle
        cx={MX}
        cy={MY}
        r={11}
        fill={BLUE}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx={MX} cy={MY} r={4.5} fill="white" />
      <circle cx={88} cy={MY} r={6} fill={BG} stroke={BLUE} strokeWidth={2} />
    </svg>
  );
};

export const AutonomousWorkflowIcon: React.FC<{ className?: string }> = ({
  className,
}) => {
  const [step, setStep] = useState(0);
  const { NODES, LINES, INTERVAL } = WORKFLOW_ICON;

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 4), INTERVAL);
    return () => clearInterval(id);
  }, [INTERVAL]);

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {LINES.map(([from, to], i) => (
        <motion.line
          key={i}
          x1={NODES[from]!.x}
          y1={NODES[from]!.y}
          x2={NODES[to]!.x}
          y2={NODES[to]!.y}
          initial={{ stroke: '#E2E8F0', strokeWidth: 1.5 }}
          animate={{
            stroke: step === from || step === to ? BLUE : '#E2E8F0',
            strokeWidth: step === from || step === to ? 2.5 : 1.5,
          }}
          transition={{ duration: 0.2 }}
        />
      ))}

      {NODES.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={10}
          strokeWidth={1.5}
          animate={{
            fill: i === step ? BLUE : BG,
            stroke: i === step ? BLUE : BLUE_PALE,
            scale: i === step ? 1.25 : 1,
          }}
          transition={{ duration: 0.2 }}
        />
      ))}

      <motion.circle
        r={4}
        fill="white"
        initial={{ cx: NODES[0].x, cy: NODES[0].y }}
        animate={{ cx: NODES[step]!.x, cy: NODES[step]!.y }}
        transition={{ duration: 0.2 }}
      />
    </svg>
  );
};

export const MeasuredOutcomesIcon: React.FC<{ className?: string }> = ({
  className,
}) => {
  const { BASE_Y, BARS } = OUTCOMES_ICON;
  const trendPath = `M ${BARS.map((b) => `${b.x + 6.5},${BASE_Y - b.h}`).join(' L ')}`;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {[0.3, 0.55, 0.8].map((frac) => (
        <line
          key={frac}
          x1={10}
          y1={BASE_Y - BASE_Y * frac + 18}
          x2={82}
          y2={BASE_Y - BASE_Y * frac + 18}
          stroke="#F1F5F9"
          strokeWidth={1}
        />
      ))}
      <line
        x1={10}
        y1={BASE_Y}
        x2={82}
        y2={BASE_Y}
        stroke="#CBD5E1"
        strokeWidth={1.5}
      />
      <line
        x1={10}
        y1={16}
        x2={10}
        y2={BASE_Y}
        stroke="#CBD5E1"
        strokeWidth={1.5}
      />

      {BARS.map((bar, i) => (
        <motion.rect
          key={i}
          x={bar.x}
          rx={2.5}
          width={13}
          fill={bar.color}
          initial={{ height: 2, y: BASE_Y - 2 }}
          animate={{
            height: [2, bar.h, bar.h, 2],
            y: [BASE_Y - 2, BASE_Y - bar.h, BASE_Y - bar.h, BASE_Y - 2],
          }}
          transition={{
            duration: 3.6,
            delay: i * 0.12,
            repeat: Infinity,
            times: [0, 0.28, 0.75, 1],
            ease: 'easeOut',
          }}
        />
      ))}

      <motion.path
        d={trendPath}
        stroke={BLUE}
        strokeWidth={2}
        fill="none"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
        transition={{
          duration: 3.6,
          delay: 0.5,
          repeat: Infinity,
          times: [0, 0.32, 0.75, 1],
          ease: 'easeOut',
        }}
      />

      {BARS.map((bar, i) => (
        <motion.circle
          key={i}
          cx={bar.x + 6.5}
          r={3}
          fill={BLUE}
          initial={{ cy: BASE_Y - 2, opacity: 0 }}
          animate={{
            cy: [BASE_Y - 2, BASE_Y - bar.h, BASE_Y - bar.h, BASE_Y - 2],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3.6,
            delay: i * 0.12 + 0.5,
            repeat: Infinity,
            times: [0, 0.28, 0.75, 1],
            ease: 'easeOut',
          }}
        />
      ))}

      <motion.g
        animate={{ y: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M 88 34 L 88 24"
          stroke={BLUE}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <path
          d="M 84 29 L 88 24 L 92 29"
          stroke={BLUE}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </motion.g>
    </svg>
  );
};

export const TrustGovernanceIcon: React.FC<{ className?: string }> = ({
  className,
}) => <DomainTunedIcon className={className} />;

export const SecurityFoundationIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <motion.path
      d="M 50 10 L 84 26 L 84 55 C 84 73 70 86 50 92 C 30 86 16 73 16 55 L 16 26 Z"
      stroke={BLUE_PALE}
      strokeWidth="2"
      fill="none"
      animate={{ scale: [1, 1.3], opacity: [0.55, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
      style={{ transformOrigin: '50px 51px' }}
    />
    <motion.path
      d="M 50 10 L 84 26 L 84 55 C 84 73 70 86 50 92 C 30 86 16 73 16 55 L 16 26 Z"
      stroke={BLUE_PALE}
      strokeWidth="2"
      fill="none"
      animate={{ scale: [1, 1.3], opacity: [0.55, 0] }}
      transition={{
        duration: 2.4,
        repeat: Infinity,
        delay: 1.2,
        ease: 'easeOut',
      }}
      style={{ transformOrigin: '50px 51px' }}
    />
    <path
      d="M 50 10 L 84 26 L 84 55 C 84 73 70 86 50 92 C 30 86 16 73 16 55 L 16 26 Z"
      fill={BLUE}
    />
    <path
      d="M 50 14 L 80 28 L 80 43 C 67 39 50 37 50 37 C 50 37 33 39 20 43 L 20 28 Z"
      fill="white"
      fillOpacity="0.1"
    />
    <path
      d="M 50 17 L 77 30 L 77 54 C 77 69 65 80 50 86 C 35 80 23 69 23 54 L 23 30 Z"
      stroke="white"
      strokeWidth="0.8"
      strokeOpacity="0.18"
      fill="none"
    />
    <rect x="35" y="53" width="30" height="22" rx="5" fill="white" />
    <motion.path
      d="M 41 53 L 41 44 C 41 35 59 35 59 44 L 59 53"
      stroke="white"
      strokeWidth="4.5"
      strokeLinecap="round"
      fill="none"
      animate={{ y: [-8, 0, 0, -8] }}
      transition={{
        duration: 3.8,
        repeat: Infinity,
        times: [0, 0.26, 0.72, 1],
        ease: [0.4, 0, 0.2, 1],
      }}
    />
    <circle cx="50" cy="63" r="4" fill={BLUE} />
    <rect x="48.2" y="63.5" width="3.6" height="5" rx="1" fill={BLUE} />
  </svg>
);
