'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Search, ArrowRight, ArrowUpRight, Car as CarIcon, Shield, BadgeCheck, Zap,
  Trophy, Star, ChevronDown,
} from 'lucide-react';
import { INVENTORY, BRANDS, TESTIMONIALS, FAQS, WHY_US } from '@/lib/data';
import { fmtNGN, unsplash as U } from '@/lib/format';
import { CarCard } from '@/components/CarCard';
import { ImageWithFallback } from '@/components/ImageWithFallback';

const ICON_MAP = { Shield, BadgeCheck, Zap, Trophy } as const;

export default function LandingPage() {
  const router = useRouter();
  const [openFAQ, setOpenFAQ] = useState<number>(0);
  const [heroQ, setHeroQ] = useState('');
  const [heroPrice, setHeroPrice] = useState('all');
  const [heroBody, setHeroBody] = useState('any');

  const featured = INVENTORY.filter((c) => c.badges.includes('Featured'));
  const popularBrands = BRANDS.slice(0, 8);

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroQ) params.set('q', heroQ);
    if (heroPrice !== 'all') params.set('price', heroPrice);
    if (heroBody !== 'any') params.set('body', heroBody);
    const qs = params.toString();
    router.push(`/inventory${qs ? `?${qs}` : ''}`);
  };

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden hero-grad">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 pt-10 lg:pt-16 pb-16 lg:pb-24">
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16 items-center">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 text-xs font-medium text-ink-600 dark:text-ink-300 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                2,148 verified cars live right now
              </div>
              <h1 className="text-[44px] lg:text-[72px] leading-[0.95] font-semibold tracking-[-0.03em]">
                The right car,<br />
                <span className="font-serif-i font-normal text-brand-500">honestly</span> bought<br />
                or sold.
              </h1>
              <p className="text-base lg:text-lg text-ink-600 dark:text-ink-400 mt-6 max-w-lg leading-relaxed">
                Inspected. Verified. Financed. Akinkem connects you to Nigeria&apos;s most trusted dealers and private sellers — for everything from a Camry to a Continental GT.
              </p>

              <form onSubmit={handleHeroSearch} className="mt-8 bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-2 shadow-soft max-w-2xl">
                <div className="flex flex-col md:flex-row gap-2">
                  <div className="flex-1 relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
                    <input
                      value={heroQ}
                      onChange={(e) => setHeroQ(e.target.value)}
                      placeholder="Search by make, model, or year"
                      className="w-full pl-11 pr-3 h-12 bg-transparent text-sm placeholder:text-ink-400 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 md:flex gap-2">
                    <select value={heroPrice} onChange={(e) => setHeroPrice(e.target.value)}
                      className="h-12 px-4 text-sm font-medium bg-ink-100 dark:bg-ink-800 rounded-xl border-0 focus:outline-none cursor-pointer">
                      <option value="all">Any price</option>
                      <option value="0-15">Under ₦15M</option>
                      <option value="15-30">₦15M – ₦30M</option>
                      <option value="30-80">₦30M – ₦80M</option>
                      <option value="80+">₦80M+</option>
                    </select>
                    <select value={heroBody} onChange={(e) => setHeroBody(e.target.value)}
                      className="h-12 px-4 text-sm font-medium bg-ink-100 dark:bg-ink-800 rounded-xl border-0 focus:outline-none cursor-pointer">
                      <option value="any">Any body</option>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Coupe">Coupe</option>
                    </select>
                  </div>
                  <button type="submit" className="h-12 px-6 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition">
                    Search <ArrowRight size={14} />
                  </button>
                </div>
              </form>

              <div className="flex items-center gap-6 mt-8 text-xs text-ink-500 dark:text-ink-400">
                <div className="flex items-center gap-1.5"><Shield size={14} className="text-brand-500" /> 150-point inspection</div>
                <div className="flex items-center gap-1.5"><Zap size={14} className="text-brand-500" /> 48-hr loan decisions</div>
                <div className="hidden sm:flex items-center gap-1.5"><BadgeCheck size={14} className="text-brand-500" /> 7-day return</div>
              </div>
            </div>

            <div className="relative h-[420px] lg:h-[560px]">
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-3">
                <div className="col-span-4 row-span-4 relative rounded-3xl overflow-hidden shadow-lift">
                  <ImageWithFallback src={U('1503376780353-7e6692767b70', 1400)} alt="Mercedes G63" className="absolute inset-0" sizes="(min-width: 1024px) 40vw, 100vw" priority />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="text-[10px] uppercase tracking-widest opacity-80 mb-1">Featured</div>
                    <div className="text-2xl font-semibold">G63 AMG</div>
                    <div className="text-sm opacity-90">{fmtNGN(285_000_000)}</div>
                  </div>
                </div>
                <div className="col-span-2 row-span-3 col-start-5 relative rounded-3xl overflow-hidden shadow-lift">
                  <ImageWithFallback src={U('1492144534655-ae79c964c9d7', 800)} alt="Porsche 911" className="absolute inset-0" sizes="20vw" />
                </div>
                <div className="col-span-2 row-span-3 col-start-5 row-start-4 relative rounded-3xl overflow-hidden shadow-lift">
                  <ImageWithFallback src={U('1605559424843-9e4c228bf1c2', 800)} alt="Bentley" className="absolute inset-0" sizes="20vw" />
                </div>
                <div className="col-span-4 row-span-2 col-start-1 row-start-5 relative rounded-3xl overflow-hidden bg-brand-500 p-6 flex items-end shadow-glow">
                  <div className="text-white">
                    <div className="text-[10px] uppercase tracking-widest opacity-80 mb-1">In stock today</div>
                    <div className="flex items-baseline gap-2">
                      <div className="text-4xl font-semibold tracking-tight">2,148</div>
                      <div className="text-sm opacity-80">verified cars</div>
                    </div>
                    <div className="text-xs opacity-80 mt-2">Across Lagos · Abuja · Port Harcourt · Ibadan</div>
                  </div>
                  <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/10" />
                  <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/15 flex items-center justify-center text-white">
                    <CarIcon size={22} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-ink-200/70 dark:border-ink-800 py-6 overflow-hidden bg-white dark:bg-ink-950">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span key={i} className="text-2xl lg:text-3xl font-semibold tracking-tight text-ink-400 dark:text-ink-600">
              {b.name}
            </span>
          ))}
        </div>
      </section>

      {/* POPULAR BRANDS */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 py-16 lg:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Shop by brand</div>
            <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight">Popular makes</h2>
          </div>
          <Link href="/inventory" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold hover:text-brand-500">
            View all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
          {popularBrands.map((b) => (
            <Link
              key={b.id}
              href={`/inventory?brand=${b.id}`}
              className="group relative bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-6 flex flex-col items-start hover:shadow-lift hover:-translate-y-0.5 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-ink-100 dark:bg-ink-950 flex items-center justify-center mb-4 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                <CarIcon size={20} />
              </div>
              <div className="font-semibold text-lg tracking-tight">{b.name}</div>
              <div className="text-xs text-ink-500 dark:text-ink-400 mt-1">{b.count} cars</div>
              <ArrowUpRight size={16} className="absolute top-5 right-5 text-ink-400 group-hover:text-brand-500 transition" />
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 py-8 lg:py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Featured this week</div>
            <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight">Hand-picked inventory</h2>
          </div>
          <Link href="/inventory" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold hover:text-brand-500">
            Browse all 2,148 <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.slice(0, 6).map((car) => <CarCard key={car.id} car={car} />)}
        </div>
      </section>

      {/* WHY US */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-24">
            <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Why Akinkem</div>
            <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight leading-[1.05]">
              Built on the one thing dealerships almost never offer.<br />
              <span className="font-serif-i font-normal text-brand-500">Honesty.</span>
            </h2>
            <p className="text-ink-600 dark:text-ink-400 mt-6 leading-relaxed">
              We don&apos;t hide accident history. We don&apos;t oversell. Every car is inspected, every seller is verified, every loan offer is real. If a car isn&apos;t right, send it back within 7 days.
            </p>
            <Link href="/about" className="inline-flex items-center gap-1.5 mt-8 font-semibold text-sm text-brand-500 hover:gap-3 transition-all">
              About our standards <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {WHY_US.map((item) => {
              const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP];
              return (
                <div key={item.title} className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-7 hover:shadow-lift transition">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center mb-5">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-semibold text-lg tracking-tight">{item.title}</h3>
                  <p className="text-sm text-ink-600 dark:text-ink-400 mt-2 leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELL CTA */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 py-8">
        <div className="relative bg-ink-950 text-white rounded-3xl overflow-hidden p-10 lg:p-16">
          <div className="absolute inset-0">
            <ImageWithFallback src={U('1494976388531-d1058494cdd8', 1800)} alt="" className="absolute inset-0 opacity-30" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-transparent" />
          </div>
          <div className="relative max-w-xl">
            <div className="text-xs uppercase tracking-widest text-brand-300 font-semibold mb-3">Sell with us</div>
            <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight leading-[1.05]">
              Get a fair offer for your car in <span className="font-serif-i font-normal text-brand-300">24 hours.</span>
            </h2>
            <p className="text-ink-300 mt-5 leading-relaxed">
              Skip the haggling. Bring your car to any Akinkem hub for a free, certified inspection. We&apos;ll list it for you on consignment or buy it outright the same day.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href="/sell" className="px-6 py-3 bg-white text-ink-950 rounded-full font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-ink-100 transition">
                Get instant offer <ArrowRight size={14} />
              </Link>
              <Link href="#" className="px-6 py-3 border border-white/30 rounded-full font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-white/10 transition">
                Book inspection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 py-16 lg:py-24">
        <div className="mb-10">
          <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Customer stories</div>
          <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight">Trusted by 12,400+ buyers and sellers</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-6 flex flex-col">
              <div className="flex gap-0.5 text-amber-500 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm leading-relaxed flex-1">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-5 pt-5 border-t border-ink-100 dark:border-ink-800">
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-ink-500 dark:text-ink-400">{t.role} · {t.location}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[1100px] mx-auto px-5 lg:px-10 py-16 lg:py-24">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">FAQ</div>
          <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight">Common questions</h2>
        </div>

        <div className="flex flex-col gap-2">
          {FAQS.map((f, i) => (
            <div key={f.q} className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenFAQ(openFAQ === i ? -1 : i)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-ink-50 dark:hover:bg-ink-900/60 transition"
              >
                <span className="font-semibold text-base lg:text-lg">{f.q}</span>
                <span className={`w-8 h-8 rounded-full bg-ink-100 dark:bg-ink-800 flex items-center justify-center transition-transform ${openFAQ === i ? 'rotate-180' : ''}`}>
                  <ChevronDown size={14} />
                </span>
              </button>
              {openFAQ === i && (
                <div className="px-6 pb-6 text-sm text-ink-600 dark:text-ink-400 leading-relaxed">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 py-16">
        <div className="bg-brand-500 text-white rounded-3xl p-10 lg:p-16 grid lg:grid-cols-2 gap-10 items-center relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-white/10" />
          <div className="absolute -right-40 -bottom-40 w-[400px] h-[400px] rounded-full bg-white/5" />
          <div className="relative">
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight leading-tight">
              Get the best deals delivered to your inbox weekly.
            </h2>
            <p className="text-white/80 mt-3 text-sm lg:text-base">
              Hand-picked inventory, price drops, and market insights. No spam.
            </p>
          </div>
          <form
            className="relative flex gap-2 bg-white p-2 rounded-2xl shadow-lift"
            onSubmit={(e) => { e.preventDefault(); alert('Subscribed — welcome!'); }}
          >
            <input
              type="email"
              required
              placeholder="you@email.com"
              className="flex-1 px-4 h-12 text-ink-900 text-sm bg-transparent focus:outline-none"
            />
            <button className="h-12 px-5 bg-ink-950 text-white rounded-xl font-semibold text-sm">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
