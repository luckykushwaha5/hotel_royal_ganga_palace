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
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-charcoal-950 text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-4">
        <h2 className="font-serif text-3xl font-bold text-gold-400">Something went wrong</h2>
        <p className="text-sm text-gray-300">
          We encountered an issue loading this page. Please try again.
        </p>
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-gold-500 text-charcoal-950 font-bold rounded-full text-xs uppercase tracking-widest"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
