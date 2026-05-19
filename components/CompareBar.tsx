'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { INVENTORY } from '@/lib/data';
import { fmtNumber, fmtPrice } from '@/lib/format';
import { useAppStore } from '@/lib/store';
import { ImageWithFallback } from './ImageWithFallback';

export function CompareBar() {
  const { compare, currency, toggleCompare } = useAppStore();
  const [open, setOpen] = useState(false);

  if (compare.length === 0) return null;

  const cars = compare.map((id) => INVENTORY.find((c) => c.id === id)).filter(Boolean) as typeof INVENTORY;

  return (
    <>
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 bg-ink-950 text-white rounded-2xl shadow-lift px-3 py-2.5 flex items-center gap-3">
        <div className="flex -space-x-3">
          {cars.slice(0, 4).map((c) => (
            <div key={c.id} className="w-9 h-9 rounded-full bg-ink-800 border-2 border-ink-950 overflow-hidden relative">
              <ImageWithFallback src={c.images[0]} alt="" className="w-full h-full" sizes="36px" />
            </div>
          ))}
        </div>
        <div className="text-sm font-medium pr-2">
          Comparing <span className="font-semibold">{cars.length}</span> {cars.length === 1 ? 'car' : 'cars'}
        </div>
        <button
          onClick={() => setOpen(true)}
          disabled={cars.length < 2}
          className="px-4 py-1.5 bg-white text-ink-950 rounded-full text-xs font-semibold disabled:opacity-50"
        >
          Compare now
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="min-h-full p-4 lg:p-10 flex items-start justify-center">
            <div className="w-full max-w-6xl bg-white dark:bg-ink-950 rounded-3xl overflow-hidden">
              <div className="flex items-center justify-between px-6 lg:px-10 py-5 border-b border-ink-200 dark:border-ink-800">
                <div>
                  <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold">Side by side</div>
                  <h2 className="text-2xl font-semibold tracking-tight">Compare {cars.length} cars</h2>
                </div>
                <button onClick={() => setOpen(false)} className="w-10 h-10 rounded-full bg-ink-100 dark:bg-ink-900 flex items-center justify-center">
                  <X size={16} />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr>
                      <th className="w-32" />
                      {cars.map((c) => (
                        <th key={c.id} className="p-4 text-left align-top">
                          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-ink-100 dark:bg-ink-900 mb-3 relative">
                            <ImageWithFallback src={c.images[0]} alt={c.title} className="absolute inset-0" sizes="200px" />
                          </div>
                          <div className="font-semibold text-sm">{c.title}</div>
                          <div className="text-xs text-ink-500 mt-0.5">{c.location}</div>
                          <button onClick={() => toggleCompare(c.id)} className="mt-2 text-xs text-red-500 font-medium">
                            Remove
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: 'Price',        get: (c: typeof cars[number]) => fmtPrice(c.priceNGN, c.priceUSD, currency) },
                      { label: 'Year',         get: (c: typeof cars[number]) => c.year },
                      { label: 'Mileage',      get: (c: typeof cars[number]) => `${fmtNumber(c.mileage)} ${c.mileageUnit}` },
                      { label: 'Engine',       get: (c: typeof cars[number]) => c.engine },
                      { label: 'Horsepower',   get: (c: typeof cars[number]) => `${c.hp} hp` },
                      { label: 'Transmission', get: (c: typeof cars[number]) => c.transmission },
                      { label: 'Fuel',         get: (c: typeof cars[number]) => c.fuel },
                      { label: 'Drivetrain',   get: (c: typeof cars[number]) => c.drivetrain },
                      { label: 'Body type',    get: (c: typeof cars[number]) => c.bodyType },
                      { label: 'Seats',        get: (c: typeof cars[number]) => c.seats },
                      { label: 'Color',        get: (c: typeof cars[number]) => c.color },
                      { label: 'Condition',    get: (c: typeof cars[number]) => c.condition },
                      { label: 'Location',     get: (c: typeof cars[number]) => c.location },
                    ].map((r, i) => (
                      <tr key={r.label} className={i % 2 === 0 ? 'bg-ink-50/60 dark:bg-ink-900/40' : ''}>
                        <td className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-ink-500">{r.label}</td>
                        {cars.map((c) => (
                          <td key={c.id} className="px-4 py-3 text-sm">{r.get(c)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
