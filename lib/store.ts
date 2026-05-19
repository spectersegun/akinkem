'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Currency } from './types';

type AppState = {
  saved: string[];
  compare: string[];
  currency: Currency;
  dark: boolean;
  toggleSaved: (id: string) => void;
  toggleCompare: (id: string) => void;
  isSaved: (id: string) => boolean;
  isCompared: (id: string) => boolean;
  setCurrency: (c: Currency) => void;
  setDark: (d: boolean) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      saved: [],
      compare: [],
      currency: 'NGN',
      dark: false,
      toggleSaved: (id) =>
        set((s) => ({
          saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id],
        })),
      toggleCompare: (id) =>
        set((s) => ({
          compare: s.compare.includes(id) ? s.compare.filter((x) => x !== id) : [...s.compare, id],
        })),
      isSaved: (id) => get().saved.includes(id),
      isCompared: (id) => get().compare.includes(id),
      setCurrency: (c) => set({ currency: c }),
      setDark: (d) => set({ dark: d }),
    }),
    { name: 'akinkem-store' },
  ),
);

// Hydration helper — Zustand persist runs on client only; this avoids SSR mismatch
// for components that read from the store. Use as: const hydrated = useHydrated();
export function useHydrated() {
  if (typeof window === 'undefined') return false;
  return true;
}
