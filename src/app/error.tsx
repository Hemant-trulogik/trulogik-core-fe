'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled error:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4 font-poppins text-[#111827]">
          Something went wrong
        </h1>
        <p className="text-[#374151] mb-6 font-poppins">
          We&apos;re sorry, but something unexpected happened. Please try
          again.
        </p>
        <button
          onClick={reset}
          className="bg-[#3662E3] hover:opacity-90 text-white px-6 py-3 rounded-full font-poppins font-semibold transition-opacity"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
