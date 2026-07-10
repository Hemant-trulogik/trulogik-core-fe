import type { Metadata } from 'next';
import AboutUsPage from '@/views/AboutUsPage';
import { pageMetadataContent } from '@/content/metadata';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: pageMetadataContent.pages.aboutUs.title,
  description: pageMetadataContent.pages.aboutUs.description,
  path: '/about-us',
});

export default function Page() {
  return <AboutUsPage />;
}
