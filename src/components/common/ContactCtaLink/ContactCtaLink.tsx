'use client';

import React from 'react';
import Link, { type LinkProps } from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import arrowIcon from '@/assets/icons/arrow-up-right.png';

const MotionLink = motion.create(Link);
const MotionA = motion.a;
const MotionImage = motion.create(Image);

const baseLinkClass =
  'inline-flex items-center gap-2 sm:gap-3 lg:gap-[10px] rounded-full lg:rounded-[40px] border border-[#3662E3] text-[#fff] bg-[#155AD1] font-poppins font-semibold leading-8 sm:leading-8 lg:leading-[32px] no-underline hover:bg-[#3662E3] hover:border-[#3662E3] transition-colors duration-200';

const linkStyle: React.CSSProperties = {
  fontSize: 'clamp(13px, 1.11vw, 16px)',
  padding: 'clamp(0.6rem, 0.83vw, 12px) clamp(1.25rem, 1.94vw, 28px)',
};

type BaseContactCtaLinkProps = {
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  'aria-label'?: string;
};

type ContactCtaExternalProps = BaseContactCtaLinkProps & {
  href: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
};

type ContactCtaInternalProps = BaseContactCtaLinkProps & {
  href?: undefined;
  to?: LinkProps['href'];
  replace?: LinkProps['replace'];
  scroll?: LinkProps['scroll'];
  prefetch?: LinkProps['prefetch'];
};

export type ContactCtaLinkProps =
  | ContactCtaExternalProps
  | ContactCtaInternalProps;

const ContactCtaLink: React.FC<ContactCtaLinkProps> = (props) => {
  const { className = '', children, onClick, 'aria-label': ariaLabel } = props;

  const accessibleLabel =
    ariaLabel ?? (typeof children === 'string' ? children : undefined);

  const arrow = (
    <MotionImage
      src={arrowIcon}
      alt=""
      className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"
      aria-hidden="true"
      initial={{ opacity: 0, x: -6 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.55,
        ease: 'easeOut' as const,
        delay: 0.1,
      }}
    />
  );

  const motionShellProps = {
    className: `${baseLinkClass} ${className}`.trim(),
    style: linkStyle,
    initial: { opacity: 0, x: -18 },
    whileInView: { opacity: 1, x: 0 },
    whileHover: {
      scale: 1.03,
      transition: { duration: 0.18, ease: 'easeOut' as const },
    },
    whileTap: {
      scale: 0.98,
      transition: { duration: 0.18, ease: 'easeOut' as const },
    },
    viewport: { once: true, margin: '-100px' },
    transition: {
      duration: 0.65,
      ease: 'easeOut' as const,
      delay: 0.16,
    },
    'aria-label': accessibleLabel,
    onClick,
  };

  if ('href' in props && props.href) {
    const { href, target = '_blank', rel = 'noopener noreferrer' } = props;
    return (
      <MotionA href={href} target={target} rel={rel} {...motionShellProps}>
        {children}
        {arrow}
      </MotionA>
    );
  }

  const internal = props as ContactCtaInternalProps;
  const { to = '/contact-us', replace, scroll, prefetch } = internal;

  return (
    <MotionLink
      href={to}
      replace={replace}
      scroll={scroll}
      prefetch={prefetch}
      {...motionShellProps}
    >
      {children}
      {arrow}
    </MotionLink>
  );
};

export default ContactCtaLink;
