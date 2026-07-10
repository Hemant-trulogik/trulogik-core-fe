import type { Metadata } from 'next';
import Product from '@/views/Product';
import { pageMetadataContent } from '@/content/metadata';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: pageMetadataContent.pages.product.title,
  description: pageMetadataContent.pages.product.description,
  path: '/products',
});

export default function Page() {
  return <Product />;
}
