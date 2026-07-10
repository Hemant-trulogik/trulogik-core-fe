import type { Metadata } from 'next';
import CareersPage from '@/views/CareersPage';
import { pageMetadataContent } from '@/content/metadata';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: pageMetadataContent.pages.careers.title,
  description: pageMetadataContent.pages.careers.description,
  path: '/careers',
});

export default function Page() {
  return <CareersPage />;
}
