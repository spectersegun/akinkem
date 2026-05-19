'use client';

import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { INVENTORY } from '@/lib/data';
import { useAppStore } from '@/lib/store';
import { CarCard } from '@/components/CarCard';

export default function SavedPage() {
  const saved = useAppStore((s) => s.saved);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const cars = INVENTORY.filter((c) => saved.includes(c.id));

  return (
    <main className="max-w-[1440px] mx-auto px-5 lg:px-10 py-10">
      <div className="mb-8">
        <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Your shortlist</div>
        <h1 className="text-3xl lg:text-5xl font-semibold tracking-tight">
          Saved cars · {mounted ? cars.length : 0}
        </h1>
      </div>

      {!mounted || cars.length === 0 ? (
        <div className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-16 text-center">
          <div className="w-14 h-14 rounded-full bg-ink-100 dark:bg-ink-950 mx-auto flex items-center justify-center mb-4">
            <Heart size={20} className="opacity-50" />
          </div>
          <h3 className="text-xl font-semibold">No saved cars yet</h3>
          <p className="text-sm text-ink-500 mt-2">Tap the heart on any listing to save it here.</p>
          <Link href="/inventory" className="inline-flex items-center gap-1 mt-5 px-5 py-2.5 bg-brand-500 text-white rounded-full text-sm font-semibold">
            Browse inventory <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cars.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      )}
    </main>
  );
}
