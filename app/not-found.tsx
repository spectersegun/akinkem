import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="max-w-[1440px] mx-auto px-5 lg:px-10 py-20">
      <div className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-3xl p-16 text-center">
        <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-3">404</div>
        <h1 className="text-3xl lg:text-5xl font-semibold tracking-tight">Page not found</h1>
        <p className="text-sm text-ink-500 mt-3 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist, or it&apos;s been moved.
        </p>
        <Link href="/" className="inline-flex items-center gap-1 mt-6 px-5 py-2.5 bg-brand-500 text-white rounded-full text-sm font-semibold">
          Back home <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
