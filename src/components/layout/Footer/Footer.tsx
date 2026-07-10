import React from 'react';
import Image from 'next/image';
import { siteContent } from '@/content/site';
import logo from '@/assets/images/nameLogo.png';
import soc2Badge from '@/assets/images/certification-soc2.png';
import hitrustBadge from '@/assets/images/certification-hitrust-e1.png';
import hippaBadge from '@/assets/images/hippa.png';
import FooterLinks from './FooterLinks';
import FooterContact from './FooterContact';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  const quickLinksRoutes = [
    '/',
    '/products',
    '/about-us',
    '/contact-us',
    '/careers',
  ];
  const { footer } = siteContent;

  return (
    <footer id="site-footer" className={`bg-white text-[#263238] ${className}`}>
      <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10 lg:px-20 lg:py-12">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col">
            <div className="flex items-center">
              <div className="relative size-34 sm:size-30 md:size-40">
                <Image
                  src={logo}
                  alt="TRULOGIK Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <p className="-mt-8 max-w-[720px] font-poppins text-[18px] font-semibold leading-normal text-[#545454] sm:text-[20px] md:text-[22px] lg:text-[24px]">
              {footer.description}
            </p>
          </div>

          <div className="h-px w-full shrink-0 bg-[#007AFF]" aria-hidden />

          <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:grid-cols-3 lg:gap-8 xl:gap-12">
            <FooterLinks
              title={footer.quickLinks.title}
              links={footer.quickLinks.links}
              routes={quickLinksRoutes}
            />

            <FooterContact
              title={footer.contact.title}
              email={footer.contact.email}
              phone={footer.contact.phone}
              social={footer.social}
            />

            <section
              className="flex flex-col gap-4 sm:gap-5 md:col-span-2 lg:col-span-1"
              aria-labelledby="footer-certifications-heading"
            >
              <h2
                id="footer-certifications-heading"
                className="px-0 py-3 font-poppins text-[18px] font-semibold leading-8 text-[#263238] sm:text-[20px]"
              >
                {footer.certifications.title}
              </h2>
              <p className="max-w-xl font-poppins text-[16px] font-normal leading-7 text-[#263238] sm:text-[18px] sm:leading-8 md:text-[20px] md:leading-8">
                {footer.certifications.description}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-start gap-4 sm:gap-6">
                <Image
                  src={soc2Badge}
                  alt="AICPA SOC 2 certification badge"
                  className="h-[52px] w-[52px] shrink-0 object-contain sm:h-[60px] sm:w-[60px] md:h-[68px] md:w-[68px]"
                />
                <Image
                  src={hitrustBadge}
                  alt="HITRUST e1 certification badge"
                  className="h-[40px] w-auto max-w-[110px] shrink-0 object-contain sm:h-[46px] sm:max-w-[120px] md:h-[52px] md:max-w-[130px]"
                />
                <Image
                  src={hippaBadge}
                  alt="HIPAA compliant badge"
                  className="h-[40px] w-auto max-w-[110px] shrink-0 object-contain sm:h-[46px] sm:max-w-[120px] md:h-[52px] md:max-w-[130px]"
                />
              </div>
            </section>
          </div>

          <div className="pt-2">
            <p className="text-left font-jakarta text-[14px] font-medium leading-6 text-[#263238] sm:text-[16px] sm:leading-7 md:text-[18px] md:leading-8 lg:text-[20px] lg:leading-[32px]">
              {footer.copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
