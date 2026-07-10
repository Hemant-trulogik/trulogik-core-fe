import React from 'react';
import Link from 'next/link';

interface FooterLinksProps {
  title: string;
  links: string[];
  routes?: string[];
}

const FooterLinks: React.FC<FooterLinksProps> = ({
  title,
  links,
  routes = [],
}) => {
  return (
    <nav className="w-full max-w-[320px] md:max-w-none" aria-label={title}>
      <h3 className="mb-1 px-0 py-3 font-poppins text-[18px] font-semibold leading-8 text-[#263238] sm:text-[20px]">
        {title}
      </h3>
      <ul className="flex flex-col gap-0">
        {links.map((link, index) => {
          const route = routes[index] || '#';
          return (
            <li key={link}>
              <Link
                href={route}
                className="block px-0 py-2 font-poppins text-[16px] font-normal leading-8 text-[#155AD1] transition-opacity hover:opacity-80 sm:text-[18px] md:text-[20px] md:leading-8"
              >
                {link}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default FooterLinks;
