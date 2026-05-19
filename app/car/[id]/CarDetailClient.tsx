'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight, ChevronLeft, Heart, Share2, MapPin, Calendar, Gauge, Fuel as FuelIcon,
  Cog, Zap, Camera, Check, CheckCircle, BadgeCheck, Phone, ArrowRight,
  Star, Palette, Armchair, Cylinder, X, Twitter, Facebook, Mail,
} from 'lucide-react';
import clsx from 'clsx';
import type { Car } from '@/lib/types';
import { BRANDS } from '@/lib/data';
import { fmtNumber, fmtPrice, fmtNGN, fmtUSD } from '@/lib/format';
import { useAppStore } from '@/lib/store';
import { ImageWithFallback } from '@/components/ImageWithFallback';
import { CarCard } from '@/components/CarCard';
import { LoanCalculator } from '@/components/LoanCalculator';

export function CarDetailClient({ car, similar }: { car: Car; similar: Car[] }) {
  const { currency, saved, toggleSaved } = useAppStore();
  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState<'overview' | 'specs' | 'features' | 'inspection'>('overview');
  const [showInspect, setShowInspect] = useState(false);
  const [showShare, setShowShare] = useState(false);

  const isSaved = saved.includes(car.id);
  const price = fmtPrice(car.priceNGN, car.priceUSD, currency);
  const brandName = BRANDS.find((b) => b.id === car.brand)?.name ?? car.brand;

  return (
    <main className="max-w-[1440px] mx-auto px-5 lg:px-10 pt-6 pb-16">
      <nav className="text-xs text-ink-500 mb-5 flex items-center gap-1.5">
        <Link href="/" className="hover:text-brand-500">Home</Link>
        <ChevronRight size={11} />
        <Link href="/inventory" className="hover:text-brand-500">Inventory</Link>
        <ChevronRight size={11} />
        <Link href={`/inventory?brand=${car.brand}`} className="hover:text-brand-500">{brandName}</Link>
        <ChevronRight size={11} />
        <span className="text-ink-700 dark:text-ink-300">{car.model}</span>
      </nav>

      <div className="flex flex-col lg:flex-row lg:items-end gap-4 lg:justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              {car.condition}
            </span>
            <span className="text-xs text-ink-500">Listing {car.id}</span>
            <span className="text-xs text-ink-500 inline-flex items-center gap-1">
              <Star size={11} className="text-amber-500" fill="currentColor" /> {car.rating} · {car.reviews} reviews
            </span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-semibold tracking-tight">{car.title}</h1>
          <div className="flex items-center gap-3 text-sm text-ink-600 dark:text-ink-400 mt-2">
            <span className="inline-flex items-center gap-1"><MapPin size={13} /> {car.location}</span>
            <span>·</span>
            <span>{car.dealer}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleSaved(car.id)}
            className={clsx(
              'h-11 px-4 rounded-full text-sm font-semibold inline-flex items-center gap-2 border',
              isSaved
                ? 'bg-brand-500 text-white border-brand-500'
                : 'bg-white dark:bg-ink-900 border-ink-200 dark:border-ink-800 hover:border-ink-500',
            )}
          >
            <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} /> {isSaved ? 'Saved' : 'Save'}
          </button>
          <button
            onClick={() => setShowShare(true)}
            className="h-11 w-11 rounded-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 hover:border-ink-500 flex items-center justify-center"
            aria-label="Share"
          >
            <Share2 size={14} />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8">
        <div>
          {/* Gallery */}
          <div className="relative">
            <div className="aspect-[16/10] rounded-3xl overflow-hidden bg-ink-100 dark:bg-ink-900 relative">
              <ImageWithFallback src={car.images[activeImg]} alt={car.title} className="absolute inset-0" sizes="(min-width: 1024px) 60vw, 100vw" priority />

              <button onClick={() => setActiveImg((i) => (i - 1 + car.images.length) % car.images.length)}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 dark:bg-ink-950/90 backdrop-blur flex items-center justify-center hover:scale-105 transition">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => setActiveImg((i) => (i + 1) % car.images.length)}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 dark:bg-ink-950/90 backdrop-blur flex items-center justify-center hover:scale-105 transition">
                <ChevronRight size={16} />
              </button>

              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/60 text-white text-xs font-mono backdrop-blur inline-flex items-center gap-1.5">
                <Camera size={12} /> {activeImg + 1} / {car.images.length}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 mt-3">
              {car.images.slice(0, 4).map((src, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  aria-label={`Thumbnail ${i + 1}`}
                  className={clsx(
                    'aspect-[4/3] rounded-xl overflow-hidden border-2 transition relative',
                    activeImg === i ? 'border-brand-500' : 'border-transparent opacity-70 hover:opacity-100',
                  )}>
                  <ImageWithFallback src={src} alt="" className="absolute inset-0" sizes="200px" />
                </button>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-10 border-b border-ink-200 dark:border-ink-800 flex gap-1">
            {([
              { id: 'overview', label: 'Overview' },
              { id: 'specs', label: 'Specifications' },
              { id: 'features', label: 'Features' },
              { id: 'inspection', label: 'Inspection report' },
            ] as const).map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={clsx(
                  'px-4 py-3 text-sm font-semibold border-b-2 transition',
                  tab === t.id
                    ? 'border-brand-500 text-brand-500'
                    : 'border-transparent text-ink-500 hover:text-ink-900 dark:hover:text-white',
                )}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-6">
            {tab === 'overview' && (
              <div>
                <p className="text-base text-ink-700 dark:text-ink-300 leading-relaxed">{car.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
                  {[
                    { Icon: Calendar,  label: 'Year',     value: car.year },
                    { Icon: Gauge,     label: 'Mileage',  value: `${fmtNumber(car.mileage)} ${car.mileageUnit}` },
                    { Icon: FuelIcon,  label: 'Fuel',     value: car.fuel },
                    { Icon: Cog,       label: 'Trans.',   value: car.transmission },
                    { Icon: Cylinder,  label: 'Engine',   value: car.engine },
                    { Icon: Zap,       label: 'Power',    value: `${car.hp} hp` },
                    { Icon: Armchair,  label: 'Seats',    value: car.seats },
                    { Icon: Palette,   label: 'Color',    value: car.color },
                  ].map((s, i) => (
                    <div key={i} className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-4">
                      <div className="w-9 h-9 rounded-lg bg-brand-500/10 text-brand-500 flex items-center justify-center mb-3">
                        <s.Icon size={16} />
                      </div>
                      <div className="text-xs text-ink-500 uppercase tracking-wider">{s.label}</div>
                      <div className="font-semibold text-sm mt-0.5">{s.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'specs' && (
              <div className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl overflow-hidden">
                {[
                  ['Make', brandName],
                  ['Model', car.model],
                  ['Year', car.year],
                  ['Body type', car.bodyType],
                  ['Drivetrain', car.drivetrain],
                  ['Engine', car.engine],
                  ['Horsepower', `${car.hp} hp`],
                  ['Transmission', car.transmission],
                  ['Fuel type', car.fuel],
                  ['Mileage', `${fmtNumber(car.mileage)} ${car.mileageUnit}`],
                  ['Exterior color', car.color],
                  ['Seats', car.seats],
                  ['Doors', car.doors],
                  ['Condition', car.condition],
                ].map(([label, value], i) => (
                  <div key={label as string} className={clsx('grid grid-cols-2 px-5 py-3.5 text-sm', i % 2 === 0 && 'bg-ink-50/60 dark:bg-ink-900/40')}>
                    <div className="text-ink-500 dark:text-ink-400">{label}</div>
                    <div className="font-medium">{value}</div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'features' && (
              <div className="grid sm:grid-cols-2 gap-3">
                {car.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-xl p-4">
                    <div className="w-7 h-7 rounded-full bg-brand-500/10 text-brand-500 flex items-center justify-center flex-shrink-0">
                      <Check size={14} />
                    </div>
                    <span className="text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>
            )}

            {tab === 'inspection' && (
              <div className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                    <CheckCircle size={22} />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">150-point inspection passed</div>
                    <div className="text-xs text-ink-500">Inspected on 14 May 2026 at Akinkem Lekki Hub</div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { name: 'Engine & drivetrain', score: 98 },
                    { name: 'Brakes & suspension', score: 95 },
                    { name: 'Body & paint',        score: 92 },
                    { name: 'Interior & electronics', score: 96 },
                    { name: 'Tires & wheels',      score: 88 },
                    { name: 'Documentation',       score: 100 },
                  ].map((r) => (
                    <div key={r.name} className="bg-ink-50 dark:bg-ink-950 rounded-xl p-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium">{r.name}</span>
                        <span className="font-semibold">{r.score}/100</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-ink-200 dark:bg-ink-800 overflow-hidden">
                        <div className={clsx(
                          'h-full rounded-full',
                          r.score >= 95 ? 'bg-emerald-500' : r.score >= 85 ? 'bg-brand-500' : 'bg-amber-500',
                        )} style={{ width: `${r.score}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <Link href="#" className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-brand-500 hover:underline">
                  Download full report (PDF) <ArrowRight size={13} />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="lg:sticky lg:top-24 space-y-4">
            <div className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-6 shadow-soft">
              <div className="text-xs text-ink-500 uppercase tracking-wider">List price</div>
              <div className="text-4xl font-semibold tracking-tight mt-1">{price}</div>
              <div className="text-xs text-ink-500 mt-1 flex items-center gap-1">
                {currency === 'NGN' ? fmtUSD(car.priceUSD) : fmtNGN(car.priceNGN)} · negotiable
              </div>

              <button
                onClick={() => setShowInspect(true)}
                className="mt-5 w-full h-12 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Calendar size={15} /> Schedule test drive
              </button>
              <a
                href={`https://wa.me/2348012345678?text=Hi, I'm interested in ${encodeURIComponent(car.title)} (${car.id})`}
                target="_blank" rel="noreferrer"
                className="mt-2 w-full h-12 bg-[#25D366] hover:opacity-90 text-white rounded-xl font-semibold inline-flex items-center justify-center gap-2"
              >
                WhatsApp the seller
              </a>
              <button className="mt-2 w-full h-12 border border-ink-200 dark:border-ink-700 hover:border-ink-500 rounded-xl font-semibold inline-flex items-center justify-center gap-1.5">
                <Phone size={14} /> Call dealer
              </button>

              <div className="mt-5 pt-5 border-t border-ink-100 dark:border-ink-800 text-[11px] text-ink-500 flex items-center gap-2">
                <BadgeCheck size={13} className="text-emerald-500" /> Backed by 7-day return & 12-month powertrain warranty.
              </div>
            </div>

            <LoanCalculator car={car} />

            <div className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-5">
              <div className="text-xs text-ink-500 uppercase tracking-wider mb-3">Sold by</div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold">
                  {car.dealer.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold inline-flex items-center gap-1.5">
                    {car.dealer} <BadgeCheck size={14} className="text-brand-500" />
                  </div>
                  <div className="text-xs text-ink-500">Akinkem-verified · 4.8 ★ (127 sales)</div>
                </div>
              </div>
              <Link href="#" className="block mt-4 text-xs font-semibold text-brand-500 hover:underline">
                View dealer inventory →
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">You might also like</div>
            <h2 className="text-2xl lg:text-4xl font-semibold tracking-tight">Similar cars</h2>
          </div>
          <Link href="/inventory" className="hidden sm:inline-flex text-sm font-semibold items-center gap-1 hover:text-brand-500">
            See all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {similar.map((c) => <CarCard key={c.id} car={c} density="compact" />)}
        </div>
      </section>

      {showInspect && <InspectModal car={car} onClose={() => setShowInspect(false)} />}
      {showShare && <ShareModal car={car} onClose={() => setShowShare(false)} />}
    </main>
  );
}

function InspectModal({ car, onClose }: { car: Car; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-ink-950 rounded-3xl w-full max-w-lg overflow-hidden">
        <div className="px-6 py-5 border-b border-ink-200 dark:border-ink-800 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold">Step {step} of 3</div>
            <h2 className="text-xl font-semibold tracking-tight mt-1">
              {step === 1 ? 'Pick a date & time' : step === 2 ? 'Your details' : 'Confirmed!'}
            </h2>
          </div>
          <button onClick={onClose} aria-label="Close" className="w-9 h-9 rounded-full bg-ink-100 dark:bg-ink-900 flex items-center justify-center">
            <X size={14} />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-ink-500">Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                  className="w-full mt-1.5 h-11 px-3 bg-ink-50 dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-ink-500">Time slot</label>
                <div className="grid grid-cols-3 gap-2 mt-1.5">
                  {['10:00', '12:00', '14:00', '16:00', '17:30'].map((t) => (
                    <button key={t} onClick={() => setTime(t)}
                      className={clsx(
                        'h-11 rounded-xl border text-sm font-medium',
                        time === t ? 'bg-brand-500 text-white border-brand-500' : 'border-ink-200 dark:border-ink-800',
                      )}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="text-xs text-ink-500 bg-ink-50 dark:bg-ink-900 rounded-xl p-3 flex gap-2">
                <MapPin size={14} className="text-brand-500 flex-shrink-0 mt-0.5" />
                <div>Test drives happen at <strong>{car.dealer}</strong>, {car.location}. We&apos;ll confirm via WhatsApp.</div>
              </div>
              <button disabled={!date || !time} onClick={() => setStep(2)}
                className="w-full h-12 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-xl font-semibold disabled:opacity-50">
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-ink-500">Full name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tolu Adesanya"
                  className="w-full mt-1.5 h-11 px-3 bg-ink-50 dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-ink-500">Phone (WhatsApp)</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+234 801 234 5678"
                  className="w-full mt-1.5 h-11 px-3 bg-ink-50 dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-xl text-sm" />
              </div>
              <div className="flex gap-2">
                <button onClick={() => setStep(1)} className="flex-1 h-12 border border-ink-200 dark:border-ink-800 rounded-xl font-semibold text-sm">
                  Back
                </button>
                <button disabled={!name || !phone} onClick={() => setStep(3)}
                  className="flex-[2] h-12 bg-brand-500 text-white rounded-xl font-semibold disabled:opacity-50">
                  Confirm booking
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 mx-auto flex items-center justify-center mb-4">
                <Check size={28} />
              </div>
              <h3 className="text-xl font-semibold">Test drive booked</h3>
              <p className="text-sm text-ink-500 mt-2">{date} at {time}<br />{car.title} · {car.dealer}</p>
              <p className="text-xs text-ink-500 mt-4">We&apos;ll WhatsApp {phone} shortly to confirm.</p>
              <button onClick={onClose} className="mt-6 w-full h-12 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-xl font-semibold text-sm">
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ShareModal({ car, onClose }: { car: Car; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = `https://akinkem.auto/car/${car.id}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-ink-950 rounded-3xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Share this car</h2>
          <button onClick={onClose} aria-label="Close" className="w-9 h-9 rounded-full bg-ink-100 dark:bg-ink-900 flex items-center justify-center">
            <X size={14} />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            { name: 'WhatsApp', Icon: Phone,     bg: 'bg-[#25D366] text-white' },
            { name: 'Twitter',  Icon: Twitter,   bg: 'bg-ink-950 text-white' },
            { name: 'Facebook', Icon: Facebook,  bg: 'bg-[#1877F2] text-white' },
            { name: 'Email',    Icon: Mail,      bg: 'bg-ink-100 dark:bg-ink-900' },
          ].map((s) => (
            <button key={s.name} className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-ink-50 dark:hover:bg-ink-900">
              <div className={clsx('w-12 h-12 rounded-full flex items-center justify-center', s.bg)}>
                <s.Icon size={18} />
              </div>
              <span className="text-[11px] font-medium">{s.name}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2 bg-ink-50 dark:bg-ink-900 rounded-xl p-1.5">
          <input readOnly value={url} className="flex-1 px-3 h-10 bg-transparent text-sm focus:outline-none" />
          <button
            onClick={() => { navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
            className="h-10 px-4 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-lg text-xs font-semibold"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
}
