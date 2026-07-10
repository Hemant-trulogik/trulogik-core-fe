import React from 'react';
import type { FooterContactProps } from '@/types/ui';

function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+1 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  if (digits.length === 11 && digits.startsWith('1')) {
    return `+1 ${digits.slice(1, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  }
  return phone;
}

const FooterContact: React.FC<FooterContactProps> = ({
  title,
  email,
  phone,
  social,
}) => {
  const digits = phone.replace(/\D/g, '');
  const telDigits = digits.length === 10 ? `1${digits}` : digits;
  const telHref = `tel:+${telDigits}`;
  const displayPhone = formatPhoneDisplay(phone);

  return (
    <address className="flex w-full max-w-[320px] flex-col gap-4 not-italic md:max-w-none">
      <h3 className="px-0 py-3 font-poppins text-[18px] font-semibold leading-8 text-[#263238] sm:text-[20px]">
        {title}
      </h3>
      <div className="flex flex-col gap-2 sm:gap-3">
        <div className="flex items-center gap-2">
          <svg
            className="size-5 shrink-0 text-[#263238] sm:size-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <a
            href={`mailto:${email}`}
            className="min-w-0 break-all font-poppins text-[16px] font-normal leading-8 text-[#263238] transition-opacity hover:opacity-80 sm:text-[18px] md:text-[20px] md:leading-8"
          >
            {email}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <svg
            className="size-5 shrink-0 text-[#263238] sm:size-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          <a
            href={telHref}
            className="min-w-0 break-all font-poppins text-[16px] font-normal leading-8 text-[#263238] transition-opacity hover:opacity-80 sm:text-[18px] md:text-[20px] md:leading-8"
          >
            {displayPhone}
          </a>
        </div>
        <div className="flex items-start gap-2">
          <svg
            className="size-5 mt-1 shrink-0 text-[#263238] sm:size-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <address className="not-italic font-poppins text-[16px] font-normal leading-7 text-[#263238] sm:text-[18px] md:text-[20px] md:leading-8">
            5520 Research Park Drive,
            <br />
            Suite 235, Catonsville, MD 21228
          </address>
        </div>
        <ul className="mt-2 flex list-none flex-wrap items-center gap-4 sm:gap-5">
          <li>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#263238] transition-opacity hover:opacity-70"
              aria-label="LinkedIn"
            >
              <svg
                className="size-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </address>
  );
};

export default FooterContact;
