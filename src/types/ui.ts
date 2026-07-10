/**
 * UI component type definitions
 */

export interface SectionHeadingProps {
  heading: string;
  subheading: string;
}

export interface FooterSocialLinksProps {
  twitter: string;
  instagram: string;
  linkedin: string;
}

export interface FooterContactProps {
  title: string;
  email: string;
  phone: string;
  social: FooterSocialLinksProps;
}
