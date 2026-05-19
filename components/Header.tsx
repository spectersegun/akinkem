'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, Heart, ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import { Logo } from './Logo';
import { useAppStore } from '@/lib/store';

const NAV_LINKS = [
  { label: 'Buy',     href: '/inventory' },
  { label: 'Sell',    href: '/sell' },
  { label: 'Finance', href: '/finance' },
  { label: 'Inspect', href: '/inspect' },
  { label: 'About',   href: '/about' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { saved, currency, setCurrency, dark, setDark } = useAppStore();
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const savedCount = mounted ? saved.length : 0;

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 transition-all',
        scrolled
          ? 'bg-white/85 dark:bg-ink-950/80 backdrop-blur-md border-b border-ink-200/70 dark:border-ink-800/70'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 h-[68px] flex items-center gap-6">
        <Link href="/" className="flex-shrink-0" aria-label="Akinkem Autos home">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 ml-4">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm font-medium text-ink-700 dark:text-ink-300 hover:text-brand-500 dark:hover:text-brand-300 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        <button
          onClick={() => setCurrency(currency === 'NGN' ? 'USD' : 'NGN')}
          className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-full bg-ink-100 dark:bg-ink-900 hover:bg-ink-200 dark:hover:bg-ink-800 transition"
        >
          <span className={currency === 'NGN' ? 'text-brand-500' : 'opacity-50'}>NGN</span>
          <span className="opacity-30">/</span>
          <span className={currency === 'USD' ? 'text-brand-500' : 'opacity-50'}>USD</span>
        </button>

        <button
          onClick={() => setDark(!dark)}
          className="w-9 h-9 rounded-full flex items-center justify-center bg-ink-100 dark:bg-ink-900 hover:bg-ink-200 dark:hover:bg-ink-800 transition"
          aria-label="Toggle dark mode"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <Link
          href="/saved"
          className="relative hidden sm:flex w-9 h-9 rounded-full items-center justify-center bg-ink-100 dark:bg-ink-900 hover:bg-ink-200 dark:hover:bg-ink-800 transition"
          aria-label={`Saved cars (${savedCount})`}
        >
          <Heart size={16} />
          {savedCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {savedCount}
            </span>
          )}
        </Link>

        <Link
          href="/sell"
          className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full bg-ink-950 dark:bg-white text-white dark:text-ink-950 hover:opacity-90 transition"
        >
          Sell your car <ArrowRight size={14} />
        </Link>

        <button
          className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center bg-ink-100 dark:bg-ink-900"
          onClick={() => setOpen(true)}
          aria-label="Menu"
        >
          <Menu size={18} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[300px] bg-white dark:bg-ink-950 p-5 flex flex-col gap-1">
            <div className="flex items-center justify-between mb-4">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-ink-100 dark:bg-ink-900"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-lg text-base font-medium hover:bg-ink-100 dark:hover:bg-ink-900"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/sell"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-semibold px-4 py-3 rounded-full bg-ink-950 dark:bg-white text-white dark:text-ink-950"
            >
              Sell your car <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
