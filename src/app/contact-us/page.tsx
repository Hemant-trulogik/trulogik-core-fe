import type { Metadata } from 'next';
import ContactUsPage from '@/views/ContactUsPage';
import { pageMetadataContent } from '@/content/metadata';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: pageMetadataContent.pages.contactUs.title,
  description: pageMetadataContent.pages.contactUs.description,
  path: '/contact-us',
});

export default function Page() {
  return <ContactUsPage />;
}
