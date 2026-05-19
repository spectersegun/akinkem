'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Search, Filter, Grid as GridIcon, List as ListIcon, Sliders, ChevronLeft, ChevronRight, X,
} from 'lucide-react';
import clsx from 'clsx';
import { INVENTORY, BRANDS } from '@/lib/data';
import { fmtNGN, fmtNumber } from '@/lib/format';
import { CarCard } from '@/components/CarCard';
import { CompareBar } from '@/components/CompareBar';

const PAGE_SIZE = 9;

export default function InventoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <InventoryInner />
    </Suspense>
  );
}

function InventoryInner() {
  const searchParams = useSearchParams();

  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sort, setSort] = useState('relevance');
  const [q, setQ] = useState(searchParams.get('q') ?? '');
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [filters, setFilters] = useState({
    brand: searchParams.get('brand') ?? 'all',
    body: searchParams.get('body') ?? 'all',
    fuel: 'all',
    transmission: 'all',
    condition: 'all',
    yearMin: 2010,
    yearMax: 2026,
    priceMinNGN: 0,
    priceMaxNGN: 400_000_000,
    mileageMax: 200_000,
  });

  const update = <K extends keyof typeof filters>(k: K, v: (typeof filters)[K]) => {
    setFilters((f) => ({ ...f, [k]: v }));
    setPage(1);
  };

  const filtered = useMemo(() => {
    let out = INVENTORY.filter((c) => {
      if (q && !`${c.title} ${c.model} ${c.brand}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (filters.brand !== 'all' && c.brand !== filters.brand) return false;
      if (filters.body !== 'all' && c.bodyType !== filters.body) return false;
      if (filters.fuel !== 'all' && c.fuel !== filters.fuel) return false;
      if (filters.transmission !== 'all' && c.transmission !== filters.transmission) return false;
      if (filters.condition !== 'all' && c.condition !== filters.condition) return false;
      if (c.year < filters.yearMin || c.year > filters.yearMax) return false;
      if (c.priceNGN < filters.priceMinNGN || c.priceNGN > filters.priceMaxNGN) return false;
      if (c.mileage > filters.mileageMax) return false;
      return true;
    });

    if (sort === 'price-asc')       out = out.slice().sort((a, b) => a.priceNGN - b.priceNGN);
    else if (sort === 'price-desc') out = out.slice().sort((a, b) => b.priceNGN - a.priceNGN);
    else if (sort === 'year-desc')  out = out.slice().sort((a, b) => b.year - a.year);
    else if (sort === 'mileage-asc')out = out.slice().sort((a, b) => a.mileage - b.mileage);

    return out;
  }, [q, filters, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const bodyTypes = ['Sedan', 'SUV', 'Coupe'];
  const fuels = ['Petrol', 'Diesel', 'Hybrid', 'Electric'];
  const trans = ['Automatic', 'Manual', 'PDK'];
  const conditions = ['Brand New', 'Foreign Used', 'Locally Used'];

  const resetFilters = () => {
    setQ('');
    setFilters({
      brand: 'all', body: 'all', fuel: 'all', transmission: 'all', condition: 'all',
      yearMin: 2010, yearMax: 2026, priceMinNGN: 0, priceMaxNGN: 400_000_000, mileageMax: 200_000,
    });
    setPage(1);
  };

  const activeFilterCount = [
    filters.brand !== 'all', filters.body !== 'all', filters.fuel !== 'all',
    filters.transmission !== 'all', filters.condition !== 'all',
    filters.yearMin !== 2010 || filters.yearMax !== 2026,
    filters.priceMinNGN !== 0 || filters.priceMaxNGN !== 400_000_000,
    filters.mileageMax !== 200_000,
  ].filter(Boolean).length;

  return (
    <main className="max-w-[1440px] mx-auto px-5 lg:px-10 pt-8 pb-16">
      <div className="mb-8">
        <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">All inventory</div>
        <h1 className="text-3xl lg:text-5xl font-semibold tracking-tight">
          Browse <span className="font-serif-i font-normal">{filtered.length}</span> cars
        </h1>
        <p className="text-ink-600 dark:text-ink-400 mt-2 text-sm">
          All vehicles certified by Akinkem&apos;s 150-point inspection.
        </p>
      </div>

      <div className="sticky top-[68px] z-30 -mx-5 px-5 lg:-mx-10 lg:px-10 py-3 bg-ink-50/80 dark:bg-ink-950/80 backdrop-blur-md border-b border-ink-200/70 dark:border-ink-800">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[240px] relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search make, model, year..."
              className="w-full pl-11 pr-4 h-11 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-xl text-sm placeholder:text-ink-400 focus:outline-none focus:border-brand-500"
            />
          </div>

          <button
            onClick={() => setFiltersOpen(true)}
            className="lg:hidden h-11 px-4 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
          >
            <Filter size={14} /> Filters
            {activeFilterCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 bg-brand-500 text-white text-[10px] rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>

          <select value={sort} onChange={(e) => setSort(e.target.value)}
            className="h-11 px-4 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-xl text-sm font-medium cursor-pointer focus:outline-none">
            <option value="relevance">Sort: Relevance</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="year-desc">Year: newest first</option>
            <option value="mileage-asc">Mileage: lowest first</option>
          </select>

          <div className="h-11 p-1 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-xl flex items-center gap-0.5">
            <button onClick={() => setView('grid')} aria-label="Grid view"
              className={clsx('w-9 h-9 rounded-lg flex items-center justify-center',
                view === 'grid' ? 'bg-ink-950 dark:bg-white text-white dark:text-ink-950' : 'hover:bg-ink-100 dark:hover:bg-ink-800')}>
              <GridIcon size={14} />
            </button>
            <button onClick={() => setView('list')} aria-label="List view"
              className={clsx('w-9 h-9 rounded-lg flex items-center justify-center',
                view === 'list' ? 'bg-ink-950 dark:bg-white text-white dark:text-ink-950' : 'hover:bg-ink-100 dark:hover:bg-ink-800')}>
              <ListIcon size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8 mt-6">
        <aside className={clsx(
          filtersOpen ? 'fixed inset-0 z-50 bg-white dark:bg-ink-950 p-5 overflow-y-auto' : 'hidden',
          'lg:block lg:static lg:p-0',
        )}>
          <div className="lg:sticky lg:top-[140px]">
            {filtersOpen && (
              <div className="flex items-center justify-between mb-6 lg:hidden">
                <div className="font-semibold text-lg">Filters</div>
                <button onClick={() => setFiltersOpen(false)} className="w-8 h-8 rounded-full bg-ink-100 dark:bg-ink-900 flex items-center justify-center">
                  <X size={14} />
                </button>
              </div>
            )}

            <div className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-5">
                <div className="font-semibold flex items-center gap-2">
                  <Sliders size={16} /> Filters
                </div>
                {activeFilterCount > 0 && (
                  <button onClick={resetFilters} className="text-xs font-semibold text-brand-500 hover:underline">
                    Clear all ({activeFilterCount})
                  </button>
                )}
              </div>

              <FilterGroup title="Condition">
                <div className="flex flex-wrap gap-1.5">
                  {['all', ...conditions].map((c) => (
                    <button key={c} onClick={() => update('condition', c)}
                      className={clsx('px-3 py-1.5 rounded-full text-xs font-medium border',
                        filters.condition === c ? 'bg-brand-500 text-white border-brand-500' : 'border-ink-200 dark:border-ink-800 hover:border-ink-400')}>
                      {c === 'all' ? 'Any' : c}
                    </button>
                  ))}
                </div>
              </FilterGroup>

              <FilterGroup title="Brand">
                <select value={filters.brand} onChange={(e) => update('brand', e.target.value)}
                  className="w-full h-10 px-3 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-lg text-sm">
                  <option value="all">Any brand</option>
                  {BRANDS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </FilterGroup>

              <FilterGroup title="Body type">
                <div className="grid grid-cols-2 gap-1.5">
                  {['all', ...bodyTypes].map((b) => (
                    <button key={b} onClick={() => update('body', b)}
                      className={clsx('px-3 py-1.5 rounded-lg text-xs font-medium border',
                        filters.body === b ? 'bg-brand-500 text-white border-brand-500' : 'border-ink-200 dark:border-ink-800 hover:border-ink-400')}>
                      {b === 'all' ? 'Any' : b}
                    </button>
                  ))}
                </div>
              </FilterGroup>

              <FilterGroup title={`Price: ${fmtNGN(filters.priceMinNGN)} – ${fmtNGN(filters.priceMaxNGN)}`}>
                <div className="flex flex-col gap-2 mt-2">
                  <input type="range" min={0} max={400_000_000} step={1_000_000}
                    value={filters.priceMaxNGN}
                    onChange={(e) => update('priceMaxNGN', +e.target.value)} />
                  <div className="flex justify-between text-[10px] text-ink-500"><span>₦0</span><span>₦400M</span></div>
                </div>
              </FilterGroup>

              <FilterGroup title={`Year: ${filters.yearMin} – ${filters.yearMax}`}>
                <div className="flex flex-col gap-2 mt-2">
                  <input type="range" min={2010} max={2026} step={1}
                    value={filters.yearMin}
                    onChange={(e) => update('yearMin', +e.target.value)} />
                  <div className="flex justify-between text-[10px] text-ink-500"><span>2010</span><span>2026</span></div>
                </div>
              </FilterGroup>

              <FilterGroup title={`Max mileage: ${fmtNumber(filters.mileageMax)}`}>
                <input type="range" min={10_000} max={200_000} step={5_000}
                  value={filters.mileageMax}
                  onChange={(e) => update('mileageMax', +e.target.value)} />
              </FilterGroup>

              <FilterGroup title="Fuel type">
                <div className="grid grid-cols-2 gap-1.5">
                  {['all', ...fuels].map((f) => (
                    <button key={f} onClick={() => update('fuel', f)}
                      className={clsx('px-3 py-1.5 rounded-lg text-xs font-medium border',
                        filters.fuel === f ? 'bg-brand-500 text-white border-brand-500' : 'border-ink-200 dark:border-ink-800 hover:border-ink-400')}>
                      {f === 'all' ? 'Any' : f}
                    </button>
                  ))}
                </div>
              </FilterGroup>

              <FilterGroup title="Transmission" last>
                <div className="grid grid-cols-2 gap-1.5">
                  {['all', ...trans].map((t) => (
                    <button key={t} onClick={() => update('transmission', t)}
                      className={clsx('px-3 py-1.5 rounded-lg text-xs font-medium border',
                        filters.transmission === t ? 'bg-brand-500 text-white border-brand-500' : 'border-ink-200 dark:border-ink-800 hover:border-ink-400')}>
                      {t === 'all' ? 'Any' : t}
                    </button>
                  ))}
                </div>
              </FilterGroup>

              {filtersOpen && (
                <button onClick={() => setFiltersOpen(false)}
                  className="lg:hidden w-full mt-5 h-11 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-xl font-semibold text-sm">
                  Show {filtered.length} cars
                </button>
              )}
            </div>
          </div>
        </aside>

        <div>
          <div className="flex gap-2 overflow-x-auto pb-3 mb-4 hide-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0">
            <BrandPill name="All brands" active={filters.brand === 'all'} onClick={() => update('brand', 'all')} />
            {BRANDS.slice(0, 10).map((b) => (
              <BrandPill key={b.id} name={b.name} active={filters.brand === b.id} onClick={() => update('brand', b.id)} />
            ))}
          </div>

          {slice.length === 0 ? (
            <div className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-16 text-center">
              <div className="w-14 h-14 rounded-full bg-ink-100 dark:bg-ink-950 mx-auto flex items-center justify-center mb-4">
                <Search size={20} className="opacity-50" />
              </div>
              <h3 className="text-xl font-semibold">No cars match your filters</h3>
              <p className="text-sm text-ink-500 mt-2">Try widening the price or year range.</p>
              <button onClick={resetFilters} className="mt-5 px-5 py-2.5 bg-brand-500 text-white rounded-full text-sm font-semibold">
                Clear filters
              </button>
            </div>
          ) : (
            <div className={view === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
              : 'flex flex-col gap-4'}>
              {slice.map((car) => <CarCard key={car.id} car={car} view={view} />)}
            </div>
          )}

          {pageCount > 1 && (
            <div className="flex items-center justify-between mt-10">
              <div className="text-sm text-ink-500">
                Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                  className="w-10 h-10 rounded-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 disabled:opacity-40 flex items-center justify-center">
                  <ChevronLeft size={14} />
                </button>
                {Array.from({ length: pageCount }, (_, i) => (
                  <button key={i} onClick={() => setPage(i + 1)}
                    className={clsx('w-10 h-10 rounded-full text-sm font-semibold',
                      page === i + 1
                        ? 'bg-ink-950 dark:bg-white text-white dark:text-ink-950'
                        : 'bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800')}>
                    {i + 1}
                  </button>
                ))}
                <button onClick={() => setPage((p) => Math.min(pageCount, p + 1))} disabled={page === pageCount}
                  className="w-10 h-10 rounded-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 disabled:opacity-40 flex items-center justify-center">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <CompareBar />
    </main>
  );
}

function FilterGroup({ title, children, last }: { title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={clsx('py-4', !last && 'border-b border-ink-100 dark:border-ink-800')}>
      <div className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-2">{title}</div>
      {children}
    </div>
  );
}

function BrandPill({ name, onClick, active }: { name: string; onClick: () => void; active: boolean }) {
  return (
    <button onClick={onClick}
      className={clsx(
        'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border',
        active
          ? 'bg-ink-950 dark:bg-white text-white dark:text-ink-950 border-ink-950 dark:border-white'
          : 'bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-300 border-ink-200 dark:border-ink-800 hover:border-ink-400 dark:hover:border-ink-600',
      )}>
      {name}
    </button>
  );
}
