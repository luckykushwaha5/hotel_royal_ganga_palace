import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-charcoal-950 text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-4">
        <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">404 Error</span>
        <h2 className="font-serif text-4xl font-bold text-white">Page Not Found</h2>
        <p className="text-sm text-gray-300">
          The requested page could not be located.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-gold-500 text-charcoal-950 font-bold rounded-full text-xs uppercase tracking-widest"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
