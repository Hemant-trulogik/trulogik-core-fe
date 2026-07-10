import type { Metadata } from 'next';
import Home from '@/views/Home';
import { pageMetadataContent } from '@/content/metadata';
import { siteName, siteTagline } from '@/config/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: `${siteName} — ${siteTagline}`,
  description: pageMetadataContent.pages.home.description,
  path: '/',
});

export default function Page() {
  return <Home />;
}
