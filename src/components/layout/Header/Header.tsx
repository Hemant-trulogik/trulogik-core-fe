'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { siteContent } from '@/content/site';
import logo from '@/assets/icons/main.svg';
import logoWhite from '@/assets/icons/log_white.png';
import { useClickOutside } from '@/hooks/useClickOutside';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  useClickOutside(menuRef, () => {
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  });

  useEffect(() => {
    return () => {
      setMobileMenuOpen(false);
    };
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Dark theme only when the home hero section is in view
  useEffect(() => {
    if (pathname !== '/') {
      const reset = () => setIsHeroVisible(true);
      reset();
      return;
    }
    const check = () =>
      setIsHeroVisible(window.scrollY < window.innerHeight / 2);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [pathname]);

  const normalizedPathname =
    pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const isActive = (path: string) => normalizedPathname === path;
  const isHomePage = normalizedPathname === '/';
  const isDarkTheme = isHomePage && isHeroVisible;

  const activeColor = isDarkTheme ? '#82B1FF' : '#3662E3';
  const inactiveTextClass = isDarkTheme
    ? 'text-white hover:text-[#82B1FF]'
    : 'text-[#111827] hover:text-[#3662E3]';
  const activeTextClass = isDarkTheme ? 'text-[#82B1FF]' : 'text-[#3662E3]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b transition-colors duration-300 ${
        isDarkTheme ? 'bg-black border-black' : 'bg-white border-[#E5E7EB]'
      }`}
      style={{
        boxShadow:
          '0 1px 3px rgba(0, 0, 0, 0.08), 0 8px 24px rgba(0, 0, 0, 0.06)',
      }}
    >
      <div className="w-full py-4 flex items-center justify-between relative">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 hover:opacity-80 transition-opacity pl-4 lg:pl-6 focus-visible:outline-none"
        >
          <Image
            src={isDarkTheme ? logoWhite : logo}
            alt="TRULOGIK Logo"
            priority
            className="h-7 w-auto max-w-full object-contain sm:h-8 md:h-9"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2 h-full">
          <Link
            href="/"
            className={`font-poppins text-[16px] font-medium transition-all duration-200 relative h-full flex items-center focus-visible:outline-none ${
              isActive('/') ? activeTextClass : inactiveTextClass
            }`}
            style={
              isActive('/')
                ? {
                    borderBottom: `2px solid ${activeColor}`,
                    marginBottom: '-2px',
                  }
                : {}
            }
          >
            {siteContent.header.nav.home}
          </Link>
          <Link
            href="/products"
            className={`font-poppins text-[16px] font-medium transition-all duration-200 relative h-full flex items-center focus-visible:outline-none ${
              isActive('/products') ? activeTextClass : inactiveTextClass
            }`}
            style={
              isActive('/products')
                ? {
                    borderBottom: `2px solid ${activeColor}`,
                    marginBottom: '-2px',
                  }
                : {}
            }
          >
            {siteContent.header.nav.product}
          </Link>
          <Link
            href="/about-us"
            className={`font-poppins text-[16px] font-medium transition-all duration-200 relative h-full flex items-center focus-visible:outline-none ${
              isActive('/about-us') ? activeTextClass : inactiveTextClass
            }`}
            style={
              isActive('/about-us')
                ? {
                    borderBottom: `2px solid ${activeColor}`,
                    marginBottom: '-2px',
                  }
                : {}
            }
          >
            {siteContent.header.nav.aboutUs}
          </Link>
          <Link
            href="/contact-us"
            className={`font-poppins text-[16px] font-medium transition-all duration-200 relative h-full flex items-center focus-visible:outline-none ${
              isActive('/contact-us') ? activeTextClass : inactiveTextClass
            }`}
            style={
              isActive('/contact-us')
                ? {
                    borderBottom: `2px solid ${activeColor}`,
                    marginBottom: '-2px',
                  }
                : {}
            }
          >
            {siteContent.header.nav.contactUs}
          </Link>
          <Link
            href="/careers"
            className={`font-poppins text-[16px] font-medium transition-all duration-200 relative h-full flex items-center focus-visible:outline-none ${
              isActive('/careers') ? activeTextClass : inactiveTextClass
            }`}
            style={
              isActive('/careers')
                ? {
                    borderBottom: `2px solid ${activeColor}`,
                    marginBottom: '-2px',
                  }
                : {}
            }
          >
            {siteContent.header.nav.careers}
          </Link>
        </nav>

        <div className="flex items-center gap-4 pr-4 lg:pr-6">
          {/* <Link
            href="#"
            className="hidden lg:block bg-[#007AFF] hover:bg-[#0056CC] text-white px-6 py-2.5 rounded-[40px] transition-colors font-poppins font-semibold text-[16px]"
          >
            {siteContent.header.cta}
          </Link> */}

          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isDarkTheme
                ? 'text-white hover:bg-white/10'
                : 'text-[#111827] hover:bg-[#F3F4F6]'
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          ref={menuRef}
          id="mobile-menu"
          className={`lg:hidden border-t shadow-lg ${
            isDarkTheme
              ? 'bg-black border-white/10'
              : 'bg-white border-[#E5E7EB]'
          }`}
        >
          <ul className="flex flex-col p-4 space-y-2 list-none">
            <li>
              <Link
                href="/"
                className={`block font-poppins text-[16px] font-medium py-3 px-4 rounded-lg transition-colors ${
                  isActive('/')
                    ? isDarkTheme
                      ? 'text-[#00FFC2] bg-[#00FFC2]/10'
                      : 'text-[#3662E3] bg-[#3662E3]/10'
                    : isDarkTheme
                      ? 'text-white hover:bg-white/10 hover:text-[#00FFC2]'
                      : 'text-[#111827] hover:bg-[#F3F4F6] hover:text-[#3662E3]'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {siteContent.header.nav.home}
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className={`block font-poppins text-[16px] font-medium py-3 px-4 rounded-lg transition-colors ${
                  isActive('/products')
                    ? isDarkTheme
                      ? 'text-[#00FFC2] bg-[#00FFC2]/10'
                      : 'text-[#3662E3] bg-[#3662E3]/10'
                    : isDarkTheme
                      ? 'text-white hover:bg-white/10 hover:text-[#00FFC2]'
                      : 'text-[#111827] hover:bg-[#F3F4F6] hover:text-[#3662E3]'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {siteContent.header.nav.product}
              </Link>
            </li>
            <li>
              <Link
                href="/about-us"
                className={`block font-poppins text-[16px] font-medium py-3 px-4 rounded-lg transition-colors ${
                  isActive('/about-us')
                    ? isDarkTheme
                      ? 'text-[#00FFC2] bg-[#00FFC2]/10'
                      : 'text-[#3662E3] bg-[#3662E3]/10'
                    : isDarkTheme
                      ? 'text-white hover:bg-white/10 hover:text-[#00FFC2]'
                      : 'text-[#111827] hover:bg-[#F3F4F6] hover:text-[#3662E3]'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {siteContent.header.nav.aboutUs}
              </Link>
            </li>
            <li>
              <Link
                href="/contact-us"
                className={`block font-poppins text-[16px] font-medium py-3 px-4 rounded-lg transition-colors ${
                  isActive('/contact-us')
                    ? isDarkTheme
                      ? 'text-[#00FFC2] bg-[#00FFC2]/10'
                      : 'text-[#3662E3] bg-[#3662E3]/10'
                    : isDarkTheme
                      ? 'text-white hover:bg-white/10 hover:text-[#00FFC2]'
                      : 'text-[#111827] hover:bg-[#F3F4F6] hover:text-[#3662E3]'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {siteContent.header.nav.contactUs}
              </Link>
            </li>
            <li>
              <Link
                href="/careers"
                className={`block font-poppins text-[16px] font-medium py-3 px-4 rounded-lg transition-colors ${
                  isActive('/careers')
                    ? isDarkTheme
                      ? 'text-[#00FFC2] bg-[#00FFC2]/10'
                      : 'text-[#3662E3] bg-[#3662E3]/10'
                    : isDarkTheme
                      ? 'text-white hover:bg-white/10 hover:text-[#00FFC2]'
                      : 'text-[#111827] hover:bg-[#F3F4F6] hover:text-[#3662E3]'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {siteContent.header.nav.careers}
              </Link>
            </li>
            {/* <li className="pt-2">
              <Link
                to="#"
                className="block bg-[#007AFF] hover:bg-[#0056CC] text-white px-6 py-3 rounded-[40px] transition-colors text-center font-poppins font-semibold text-[16px]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {siteContent.header.cta}
              </Link>
            </li> */}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
