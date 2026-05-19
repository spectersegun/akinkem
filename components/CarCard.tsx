'use client';

import Link from 'next/link';
import {
  Heart, MapPin, Calendar, Gauge, Fuel as FuelIcon, Cog, Star, ArrowRight, Zap,
} from 'lucide-react';
import clsx from 'clsx';
import type { Car } from '@/lib/types';
import { fmtNumber, fmtPrice } from '@/lib/format';
import { useAppStore } from '@/lib/store';
import { ImageWithFallback } from './ImageWithFallback';

type Props = {
  car: Car;
  view?: 'grid' | 'list';
  density?: 'compact' | 'comfy';
};

export function CarCard({ car, view = 'grid', density = 'comfy' }: Props) {
  const { currency, saved, compare, toggleSaved, toggleCompare } = useAppStore();
  const isSaved = saved.includes(car.id);
  const isCompared = compare.includes(car.id);

  const price = fmtPrice(car.priceNGN, car.priceUSD, currency);
  const monthlyNGN = car.priceNGN * 0.6 * 0.022;
  const monthlyUSD = car.priceUSD * 0.6 * 0.022;
  const monthly = fmtPrice(monthlyNGN, monthlyUSD, currency);

  const condColor = car.condition === 'Brand New'
    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20'
    : 'bg-ink-100 dark:bg-ink-900 text-ink-700 dark:text-ink-300 border-ink-200 dark:border-ink-800';

  const onSave = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); toggleSaved(car.id); };
  const onCompare = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); toggleCompare(car.id); };

  if (view === 'list') {
    return (
      <Link
        href={`/car/${car.id}`}
        className="car-card group flex gap-5 p-3 bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl hover:shadow-lift transition-all"
      >
        <div className="relative w-[260px] h-[180px] flex-shrink-0 rounded-xl overflow-hidden bg-ink-100 dark:bg-ink-950">
          <ImageWithFallback src={car.images[0]} alt={car.title} className="absolute inset-0 car-card-img" sizes="260px" />
          {car.badges.includes('Featured') && (
            <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-brand-500 text-white rounded">
              Featured
            </span>
          )}
        </div>
        <div className="flex-1 py-1.5 pr-3 flex flex-col">
          <div className="flex items-start gap-3 justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={clsx('text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border', condColor)}>
                  {car.condition}
                </span>
                <span className="text-xs text-ink-500 dark:text-ink-400">{car.id}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight">{car.title}</h3>
              <div className="flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400 mt-0.5">
                <MapPin size={12} /> {car.location} · {car.dealer}
              </div>
            </div>
            <button
              onClick={onSave}
              aria-label={isSaved ? 'Remove from saved' : 'Save'}
              className={clsx(
                'w-9 h-9 rounded-full flex items-center justify-center transition',
                isSaved ? 'bg-brand-500 text-white' : 'bg-ink-100 dark:bg-ink-950 hover:bg-ink-200',
              )}
            >
              <Heart size={15} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-600 dark:text-ink-400 mt-3">
            <span className="inline-flex items-center gap-1"><Calendar size={12} /> {car.year}</span>
            <span className="inline-flex items-center gap-1"><Gauge size={12} /> {fmtNumber(car.mileage)} {car.mileageUnit}</span>
            <span className="inline-flex items-center gap-1"><FuelIcon size={12} /> {car.fuel}</span>
            <span className="inline-flex items-center gap-1"><Cog size={12} /> {car.transmission}</span>
            <span className="inline-flex items-center gap-1"><Zap size={12} /> {car.hp} hp</span>
          </div>

          <div className="mt-auto flex items-end justify-between pt-3">
            <div>
              <div className="text-2xl font-semibold tracking-tight">{price}</div>
              <div className="text-xs text-ink-500 dark:text-ink-400 mt-0.5">or {monthly}/mo · 40% down</div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onCompare}
                className={clsx(
                  'px-3 py-2 text-xs font-semibold rounded-full border transition',
                  isCompared
                    ? 'bg-brand-500 text-white border-brand-500'
                    : 'border-ink-300 dark:border-ink-700 hover:border-ink-500',
                )}
              >
                {isCompared ? '✓ Comparing' : 'Compare'}
              </button>
              <span className="px-4 py-2 text-xs font-semibold rounded-full bg-ink-950 dark:bg-white text-white dark:text-ink-950 inline-flex items-center gap-1">
                View <ArrowRight size={12} />
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/car/${car.id}`}
      className="car-card group flex flex-col bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl overflow-hidden hover:shadow-lift transition-all hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-100 dark:bg-ink-950">
        <ImageWithFallback src={car.images[0]} alt={car.title} className="absolute inset-0 car-card-img" sizes="(min-width: 1024px) 33vw, 100vw" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {car.badges.includes('Featured') && (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-brand-500 text-white rounded-md backdrop-blur">
              Featured
            </span>
          )}
          {car.badges.includes('Brand New') && (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-500 text-white rounded-md">
              Brand New
            </span>
          )}
          {car.badges.includes('Loan Available') && (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-ink-950/90 backdrop-blur text-ink-900 dark:text-ink-100 rounded-md inline-flex items-center gap-1">
              <Zap size={10} /> Loan available
            </span>
          )}
        </div>
        <button
          onClick={onSave}
          aria-label={isSaved ? 'Remove from saved' : 'Save'}
          className={clsx(
            'absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur transition',
            isSaved ? 'bg-brand-500 text-white' : 'bg-white/80 dark:bg-ink-950/70 text-ink-900 dark:text-white hover:bg-white',
          )}
        >
          <Heart size={15} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
        <div className="absolute bottom-3 right-3 px-2 py-1 text-[10px] font-mono bg-black/50 text-white rounded backdrop-blur">
          {car.images.length} photos
        </div>
      </div>

      <div className={clsx('flex flex-col gap-1', density === 'compact' ? 'p-3' : 'p-5')}>
        <div className="flex items-center gap-2">
          <span className={clsx('text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border', condColor)}>
            {car.condition}
          </span>
          <span className="text-xs text-ink-500 dark:text-ink-400 inline-flex items-center gap-0.5">
            <Star size={11} className="text-amber-500" fill="currentColor" /> {car.rating}
          </span>
        </div>

        <h3 className={clsx('font-semibold tracking-tight', density === 'compact' ? 'text-base' : 'text-lg')}>
          {car.title}
        </h3>

        <div className="flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400">
          <MapPin size={11} /> {car.location}
        </div>

        <div className="grid grid-cols-3 gap-1 mt-3 pt-3 border-t border-ink-100 dark:border-ink-800 text-[11px]">
          <div className="flex flex-col">
            <span className="text-ink-400">Mileage</span>
            <span className="font-semibold mt-0.5">{fmtNumber(car.mileage)} {car.mileageUnit}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-ink-400">Fuel</span>
            <span className="font-semibold mt-0.5">{car.fuel}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-ink-400">Trans.</span>
            <span className="font-semibold mt-0.5">{car.transmission}</span>
          </div>
        </div>

        <div className="flex items-end justify-between mt-4">
          <div>
            <div className={clsx('font-semibold tracking-tight', density === 'compact' ? 'text-lg' : 'text-2xl')}>
              {price}
            </div>
            <div className="text-[11px] text-ink-500 dark:text-ink-400">from {monthly}/mo</div>
          </div>
          <button
            onClick={onCompare}
            className={clsx(
              'text-[11px] font-semibold px-2.5 py-1.5 rounded-full border transition',
              isCompared
                ? 'bg-brand-500 text-white border-brand-500'
                : 'border-ink-200 dark:border-ink-700 hover:border-ink-500 hover:text-brand-500',
            )}
          >
            {isCompared ? '✓' : '+'} Compare
          </button>
        </div>
      </div>
    </Link>
  );
}
