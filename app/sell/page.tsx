import type { Metadata } from 'next';
import { Sliders, Shield, CheckCircle, ArrowRight, Zap, X, Check } from 'lucide-react';
import { unsplash as U, fmtNGN } from '@/lib/format';
import { ImageWithFallback } from '@/components/ImageWithFallback';
import { SellWizard } from '@/components/SellWizard';
import { SellFAQ } from '@/components/SellFAQ';

export const metadata: Metadata = {
  title: 'Sell your car · Akinkem Autos',
  description: 'Get a fair offer for your car in 24 hours. Free inspection, no listing fees, settled same day.',
};

const STEPS = [
  { n: '01', Icon: Sliders,     t: 'Value your car',  d: 'Tell us your make, model, year and mileage. Get an indicative price range instantly.' },
  { n: '02', Icon: Shield,      t: 'Free inspection', d: 'Bring it to any hub. Our team runs the 150-point check and confirms your final offer.' },
  { n: '03', Icon: CheckCircle, t: 'Sell or consign', d: 'We buy it outright, or list it on consignment and sell it on your behalf. You pick.' },
];

const SELLER_STORIES = [
  { name: 'Damilola O.', car: '2019 Toyota Camry XSE', price: '₦19.4M', days: '6 days',  quote: 'Inspected on Monday, listed Tuesday, sold the next Sunday. Settled same day they sold it.' },
  { name: 'Babajide K.', car: '2017 Mercedes E300',    price: '₦34.2M', days: '11 days', quote: 'Got offered ₦4M less by a dealer down the road. Akinkem found me a real buyer.' },
  { name: 'Aisha M.',    car: '2021 Lexus RX 350',     price: '₦52.8M', days: '4 days',  quote: 'I dreaded the haggling. The consignment route was painless — they handled the buyers entirely.' },
];

const COMPARISON = [
  { t: 'Selling yourself',  bad: true,  pts: ['Random WhatsApp buyers', 'You handle test drives', 'You verify the bank transfer', 'Average sale: 6+ weeks'] },
  { t: 'A roadside dealer', bad: true,  pts: ['Lowball offer', 'No transparency on margin', 'You wait for their buyer', 'You\'re at their mercy'] },
  { t: 'Akinkem',           bad: false, pts: ['Vetted, ready buyers', 'We handle inspections + visits', 'Settled directly to your bank', 'Average sale: 9 days'] },
];

export default function SellPage() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden hero-grad">
        <div className="max-w-[1240px] mx-auto px-5 lg:px-10 pt-12 lg:pt-20 pb-12 lg:pb-16">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 text-xs font-medium mb-6">
                <Zap size={12} className="text-brand-500" />
                Average sale time: 9 days
              </div>
              <h1 className="text-[44px] lg:text-[80px] leading-[0.92] font-semibold tracking-[-0.035em]">
                Sell your car the <span className="font-serif-i font-normal text-brand-500">easy</span> way.
              </h1>
              <p className="text-lg text-ink-600 dark:text-ink-400 mt-6 max-w-lg leading-relaxed">
                Get a fair, certified offer in 24 hours. We inspect, list, and sell your car for you — or buy it outright. Same day. Same price we quoted.
              </p>
              <div className="flex flex-wrap items-center gap-6 mt-8 text-sm text-ink-600 dark:text-ink-400">
                <span className="inline-flex items-center gap-2"><CheckCircle size={16} className="text-brand-500" /> No listing fees</span>
                <span className="inline-flex items-center gap-2"><CheckCircle size={16} className="text-brand-500" /> Free inspection</span>
                <span className="inline-flex items-center gap-2"><CheckCircle size={16} className="text-brand-500" /> Settle same day</span>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lift">
              <ImageWithFallback src={U('1605559424843-9e4c228bf1c2', 1400)} alt="" className="absolute inset-0" sizes="(min-width: 1024px) 40vw, 100vw" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute top-5 right-5 bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lift">
                <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">Last sold today</div>
                <div className="text-lg font-semibold mt-1 text-ink-950">2019 Lexus RX 350</div>
                <div className="text-xs text-emerald-600 font-semibold mt-1">{fmtNGN(38_500_000)} · 6 days listed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-[1240px] mx-auto px-5 lg:px-10 py-16 lg:py-24">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">How it works</div>
          <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight">Three steps, zero stress.</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {STEPS.map((s) => (
            <div key={s.n} className="relative bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-3xl p-7 lg:p-10">
              <div className="absolute top-7 right-7 text-5xl lg:text-7xl font-semibold text-brand-500/10 leading-none">{s.n}</div>
              <div className="w-12 h-12 rounded-xl bg-brand-500 text-white flex items-center justify-center mb-6">
                <s.Icon size={22} />
              </div>
              <h3 className="text-xl lg:text-2xl font-semibold tracking-tight">{s.t}</h3>
              <p className="text-sm text-ink-600 dark:text-ink-400 mt-3 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WIZARD */}
      <section className="max-w-[1100px] mx-auto px-5 lg:px-10 py-12 lg:py-16">
        <SellWizard />
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-[1240px] mx-auto px-5 lg:px-10 py-16 lg:py-20">
        <div className="mb-10">
          <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Recent sellers</div>
          <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight">Real stories. Real prices.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {SELLER_STORIES.map((t) => (
            <div key={t.name} className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white flex items-center justify-center font-semibold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-ink-500">{t.car}</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-ink-100 dark:border-ink-800 text-xs">
                <span className="font-semibold">{t.price}</span>
                <span className="text-ink-500">Sold in {t.days}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON */}
      <section className="max-w-[1240px] mx-auto px-5 lg:px-10 py-12 lg:py-16">
        <div className="bg-ink-950 text-white rounded-3xl p-10 lg:p-16 overflow-hidden relative">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="relative">
            <div className="text-xs uppercase tracking-widest text-brand-300 font-semibold mb-3">Why Akinkem</div>
            <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight max-w-2xl leading-[1.05]">
              Better than selling alone, safer than a roadside dealer.
            </h2>

            <div className="grid md:grid-cols-3 gap-3 mt-12">
              {COMPARISON.map((col) => (
                <div key={col.t} className={col.bad ? 'rounded-2xl p-6 bg-white/5 border border-white/10' : 'rounded-2xl p-6 bg-brand-500'}>
                  <div className="font-semibold text-sm">{col.t}</div>
                  <ul className="mt-4 space-y-2.5">
                    {col.pts.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm">
                        {col.bad
                          ? <X size={14} className="mt-1 flex-shrink-0 opacity-50" />
                          : <Check size={14} className="mt-1 flex-shrink-0" />}
                        <span className={col.bad ? 'opacity-70' : ''}>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[900px] mx-auto px-5 lg:px-10 py-16">
        <div className="text-center mb-10">
          <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">FAQ</div>
          <h2 className="text-3xl lg:text-5xl font-semibold tracking-tight">Selling questions</h2>
        </div>
        <SellFAQ />
      </section>
    </main>
  );
}
