import type { Metadata } from 'next';
import { siteUrl } from '@/config/site';

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${siteUrl}${opts.path === '/' ? '' : opts.path}`;

  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
    },
    twitter: {
      title: opts.title,
      description: opts.description,
    },
  };
}
