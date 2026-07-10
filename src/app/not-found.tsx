import Link from 'next/link';

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="w-full min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-[720px] text-center">
        <h1 className="mt-2 font-orelega text-[32px] sm:text-[40px] leading-tight text-[#111827]">
          Page not found
        </h1>
        <p className="mt-4 font-poppins text-[16px] sm:text-[18px] text-[#374151]">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[#3662E3] text-white px-6 py-3 font-poppins font-semibold text-[16px] hover:opacity-90 transition-opacity"
          >
            Go to home
          </Link>
        </div>
      </div>
    </main>
  );
}
