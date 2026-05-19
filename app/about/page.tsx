import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Shield, BadgeCheck, Zap, Trophy, ArrowRight, Check, MapPin, Clock, Phone,
} from 'lucide-react';
import { unsplash as U } from '@/lib/format';
import { ImageWithFallback } from '@/components/ImageWithFallback';

export const metadata: Metadata = {
  title: 'About · Akinkem Autos',
  description: 'We\'re here to make car buying in Nigeria honest again. Learn about our 150-point inspection, verified sellers, and 11 hubs nationwide.',
};

const STATS = [
  { value: '12,400+', label: 'Happy customers' },
  { value: '₦184B',   label: 'Cars sold' },
  { value: '6',       label: 'Cities · 11 hubs' },
  { value: '4.9',     label: 'Customer rating' },
];

const VALUES = [
  { Icon: Shield,     t: 'Radical inspection', d: 'No car gets listed without passing our 150-point check. The full report — including failures — is published on every listing.' },
  { Icon: BadgeCheck, t: 'Verified sellers',   d: 'Every dealer KYC-checked. Every private seller phone-verified. No anonymous postings, ever.' },
  { Icon: Zap,        t: 'Real financing',     d: 'Bank-backed auto loans with actual approvals in 48 hours. No predatory rates, no fake pre-qualifications.' },
  { Icon: Trophy,     t: 'Skin in the game',   d: '7-day return on every certified car. 12-month powertrain warranty. We stand behind what we sell.' },
];

const TIMELINE = [
  { year: '2019', title: 'Founded in Lagos', text: 'Started in a converted Lekki workshop with one mission — kill the dishonesty in the Nigerian used-car market.' },
  { year: '2021', title: '150-point inspection launched', text: 'Built our certified inspection programme. Every car we list now passes 150 mechanical, electrical, and documentary checks.' },
  { year: '2023', title: 'Bank partnerships', text: 'Partnered with Sterling, Stanbic, and Wema to make auto loans real for normal Nigerians — 48-hour approvals, no nonsense.' },
  { year: '2025', title: 'Nationwide hubs', text: 'Opened hubs in Abuja, Port Harcourt, and Ibadan. Free nationwide delivery on certified purchases.' },
  { year: '2026', title: 'Akinkem Concierge', text: 'Launched our flagship concierge service for luxury buyers — sourcing, importation, and end-to-end paperwork handled.' },
];

const TEAM = [
  { name: 'Adekunle Ogunjimi', role: 'Founder & CEO',      bio: 'Former mechanical engineer. Built Akinkem after being scammed twice buying his first car.' },
  { name: 'Halima Bello',      role: 'Head of Operations', bio: 'Ran logistics at Jumia. Believes great service is the only sustainable differentiator.' },
  { name: 'Tobi Adeyemi',      role: 'Chief Mechanic',     bio: 'ASE-certified. Designed our 150-point inspection programme from the ground up.' },
  { name: 'Chioma Onuoha',     role: 'Head of Finance',    bio: 'Ex-Stanbic IBTC. Architected our financing partnerships and consumer credit model.' },
];

const HUBS = [
  { city: 'Lagos · Lekki',       addr: 'Plot 12, Admiralty Way, Lekki Phase 1',  hours: 'Mon–Sat · 9am–7pm', phone: '+234 801 234 5678' },
  { city: 'Lagos · Ikeja',       addr: '34 Allen Avenue, Ikeja',                 hours: 'Mon–Sat · 9am–7pm', phone: '+234 801 234 5679' },
  { city: 'Abuja · Wuse 2',      addr: '14 Aminu Kano Crescent, Wuse 2',         hours: 'Mon–Sat · 9am–6pm', phone: '+234 802 345 6780' },
  { city: 'Port Harcourt · GRA', addr: '5 Forces Avenue, Old GRA',               hours: 'Mon–Sat · 9am–6pm', phone: '+234 803 456 7890' },
  { city: 'Ibadan · Bodija',     addr: '21 Awolowo Avenue, Bodija',              hours: 'Mon–Sat · 9am–6pm', phone: '+234 804 567 8901' },
  { city: 'Kano · Sabon Gari',   addr: '8 Murtala Mohammed Way, Sabon Gari',     hours: 'Mon–Sat · 9am–6pm', phone: '+234 805 678 9012' },
];

export default function AboutPage() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden hero-grad">
        <div className="max-w-[1240px] mx-auto px-5 lg:px-10 pt-12 lg:pt-20 pb-16 lg:pb-24">
          <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-3">About Akinkem Autos</div>
          <h1 className="text-[44px] lg:text-[88px] leading-[0.92] font-semibold tracking-[-0.035em] max-w-4xl">
            We&apos;re here to make car buying in Nigeria{' '}
            <span className="font-serif-i font-normal text-brand-500">honest again.</span>
          </h1>
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-20 mt-12">
            <div>
              <p className="text-lg lg:text-xl text-ink-700 dark:text-ink-300 leading-relaxed">
                Buying a car in Nigeria has historically been a high-stakes coin-toss. Inflated prices. Hidden accident histories. Doctored mileage. &ldquo;Trust me, brother.&rdquo;
              </p>
              <p className="text-lg lg:text-xl text-ink-700 dark:text-ink-300 leading-relaxed mt-4">
                Akinkem exists to end that. Every vehicle on our platform is independently inspected. Every seller is verified. Every loan offer is real, and every price is fair — or you get a refund within 7 days. No exceptions.
              </p>
            </div>
            <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-3xl overflow-hidden shadow-lift">
              <ImageWithFallback src={U('1492144534655-ae79c964c9d7', 1200)} alt="" className="absolute inset-0" sizes="(min-width: 1024px) 40vw, 100vw" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-[10px] uppercase tracking-widest opacity-80 mb-1">Akinkem · est. 2019</div>
                <div className="text-2xl font-semibold leading-tight">Lagos · Abuja · Port Harcourt · Ibadan · Kano</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-ink-200/70 dark:border-ink-800 bg-white dark:bg-ink-950">
        <div className="max-w-[1240px] mx-auto px-5 lg:px-10 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="text-4xl lg:text-6xl font-semibold tracking-[-0.03em]">{s.value}</div>
                <div className="text-xs uppercase tracking-wider text-ink-500 mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="max-w-[1240px] mx-auto px-5 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-24">
            <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Our principles</div>
            <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight leading-[1.05]">
              Four things we will <span className="font-serif-i font-normal text-brand-500">never</span> compromise on.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {VALUES.map((v) => (
              <div key={v.t} className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-7 hover:shadow-lift transition">
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center mb-5">
                  <v.Icon size={22} />
                </div>
                <h3 className="font-semibold text-lg tracking-tight">{v.t}</h3>
                <p className="text-sm text-ink-600 dark:text-ink-400 mt-2 leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="max-w-[1240px] mx-auto px-5 lg:px-10 py-20 lg:py-24">
        <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Our story</div>
        <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight max-w-2xl">
          From a Lekki workshop to <span className="font-serif-i font-normal">11 hubs nationwide.</span>
        </h2>

        <div className="mt-16 relative">
          <div className="absolute left-[15px] lg:left-[120px] top-2 bottom-2 w-px bg-ink-200 dark:bg-ink-800" />
          <div className="flex flex-col gap-10">
            {TIMELINE.map((t) => (
              <div key={t.year} className="flex gap-6 lg:gap-12">
                <div className="flex-shrink-0 lg:w-[120px] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center relative z-10 mt-1 flex-shrink-0">
                    <Check size={14} />
                  </div>
                  <div className="hidden lg:block text-xl font-semibold pt-1.5 text-ink-500">{t.year}</div>
                </div>
                <div className="flex-1 lg:pl-8 -ml-2">
                  <div className="lg:hidden text-sm font-semibold text-brand-500 mb-1">{t.year}</div>
                  <h3 className="text-xl lg:text-2xl font-semibold tracking-tight">{t.title}</h3>
                  <p className="text-ink-600 dark:text-ink-400 mt-2 leading-relaxed max-w-2xl">{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="max-w-[1240px] mx-auto px-5 lg:px-10 py-20 lg:py-24">
        <div className="mb-12">
          <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Leadership</div>
          <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight">The team behind Akinkem</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM.map((m) => (
            <div key={m.name} className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl overflow-hidden">
              <div className="aspect-[4/5] ph-stripe bg-ink-100 dark:bg-ink-950 flex items-center justify-center relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white flex items-center justify-center font-bold text-3xl">
                  {m.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                </div>
                <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest text-ink-400">portrait</div>
              </div>
              <div className="p-5">
                <div className="font-semibold text-base">{m.name}</div>
                <div className="text-xs text-brand-500 font-medium mt-0.5">{m.role}</div>
                <p className="text-xs text-ink-600 dark:text-ink-400 mt-3 leading-relaxed">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HUBS */}
      <section className="max-w-[1240px] mx-auto px-5 lg:px-10 py-20 lg:py-24">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-24">
            <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Find us</div>
            <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight leading-[1.05]">
              11 hubs across <span className="font-serif-i font-normal text-brand-500">6 cities.</span>
            </h2>
            <p className="text-ink-600 dark:text-ink-400 mt-5 leading-relaxed">
              Walk into any Akinkem hub for a free valuation, inspection, or test drive. No appointment needed.
            </p>
            <Link href="/inventory" className="inline-flex items-center gap-1.5 mt-8 font-semibold text-sm text-brand-500 hover:gap-3 transition-all">
              See inventory near you <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {HUBS.map((h) => (
              <div key={h.city} className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-500/10 text-brand-500 flex items-center justify-center flex-shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold">{h.city}</div>
                    <div className="text-xs text-ink-500 dark:text-ink-400 mt-1 leading-snug">{h.addr}</div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500 dark:text-ink-400 mt-3">
                      <span className="inline-flex items-center gap-1"><Clock size={11} /> {h.hours}</span>
                      <span className="inline-flex items-center gap-1"><Phone size={11} /> {h.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRESS */}
      <section className="max-w-[1240px] mx-auto px-5 lg:px-10 py-12 lg:py-16">
        <div className="text-xs uppercase tracking-widest text-ink-500 font-semibold text-center mb-8">As featured in</div>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60">
          {['BusinessDay', 'TechCabal', 'The Guardian Ng', 'CNN Africa', 'Stears', 'TechCrunch'].map((p) => (
            <div key={p} className="text-xl lg:text-2xl font-semibold tracking-tight font-serif-i">{p}</div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1240px] mx-auto px-5 lg:px-10 py-12">
        <div className="bg-ink-950 text-white rounded-3xl p-10 lg:p-16 grid lg:grid-cols-2 gap-10 items-end">
          <div>
            <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight leading-[1.05]">
              Ready to find your next car the <span className="font-serif-i font-normal text-brand-300">honest way?</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/inventory" className="px-6 py-3 bg-white text-ink-950 rounded-full font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-ink-100 transition">
              Browse inventory <ArrowRight size={14} />
            </Link>
            <Link href="/sell" className="px-6 py-3 border border-white/30 rounded-full font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-white/10 transition">
              Sell your car
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
