import type { Metadata } from 'next';
import { Poppins, Plus_Jakarta_Sans, Orelega_One } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { pageMetadataContent } from '@/content/metadata';
import { siteContent } from '@/content/site';
import { siteName, siteTagline, siteUrl } from '@/config/site';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const orelega = Orelega_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-orelega',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — ${siteTagline}`,
    template: `%s | ${siteName}`,
  },
  description: pageMetadataContent.pages.home.description,
  openGraph: {
    type: 'website',
    siteName,
    locale: 'en_US',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/opengraph-image.png'],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteName,
  url: siteUrl,
  description: siteContent.footer.description,
  email: siteContent.footer.contact.email,
  sameAs: [siteContent.footer.social.linkedin].filter(
    (url) => url && url !== '#'
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${jakarta.variable} ${orelega.variable}`}
    >
      <body className="min-h-screen bg-white flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:rounded focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header />
        <main
          id="main-content"
          className="flex-grow flex flex-col pt-[60px]"
          role="main"
        >
          {children}
        </main>
        <Footer className="mt-auto" />
      </body>
    </html>
  );
}
