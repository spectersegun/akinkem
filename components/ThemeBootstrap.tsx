'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/lib/store';

/**
 * Applies dark-mode class to <body> based on persisted Zustand state.
 * Runs only on client; safe to mount once near the top of the tree.
 */
export function ThemeBootstrap() {
  const dark = useAppStore((s) => s.dark);
  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  return null;
}
