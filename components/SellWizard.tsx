'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, CheckCircle, Info, Check } from 'lucide-react';
import clsx from 'clsx';
import { BRANDS } from '@/lib/data';
import { fmtNGN } from '@/lib/format';

const STEP_TITLES = [
  { title: 'Tell us about your car',        sub: 'A few quick details so we can value it.' },
  { title: 'Get your instant estimate',     sub: 'Indicative range based on current market data.' },
  { title: 'How would you like to sell?',   sub: 'Pick the route that suits you.' },
  { title: 'Book your free inspection',     sub: 'A 45-minute check at any Akinkem hub.' },
  { title: "You're all set",                sub: '' },
];

const BASELINE_PRICE: Record<string, number> = {
  toyota: 18_000_000, honda: 17_000_000, lexus: 38_000_000, mercedes: 75_000_000,
  bmw: 60_000_000, porsche: 120_000_000, audi: 45_000_000, ford: 22_000_000,
  nissan: 16_000_000, hyundai: 14_000_000, kia: 13_000_000, 'land-rover': 95_000_000,
  bentley: 350_000_000,
};

type Form = {
  brand: string; model: string; year: string; mileage: string; condition: string;
  transmission: string; fuel: string; color: string;
  name: string; phone: string; email: string; location: string;
  sellMode: 'consignment' | 'instant';
};

export function SellWizard() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>({
    brand: '', model: '', year: '', mileage: '', condition: 'Foreign Used',
    transmission: 'Automatic', fuel: 'Petrol', color: '',
    name: '', phone: '', email: '', location: 'Lagos — Lekki',
    sellMode: 'consignment',
  });

  const update = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));

  const valuation = useMemo(() => {
    if (!form.brand || !form.year || !form.mileage) return null;
    const baseline = BASELINE_PRICE[form.brand] ?? 20_000_000;
    const age = Math.max(0, 2026 - +form.year);
    const depreciation = Math.max(0.18, 1 - age * 0.09);
    const mileageHit = Math.max(0.7, 1 - (+form.mileage || 0) / 400_000);
    const condMult = form.condition === 'Brand New' ? 1.05 : form.condition === 'Foreign Used' ? 0.95 : 0.85;
    const v = baseline * depreciation * mileageHit * condMult;
    return {
      low:  Math.round((v * 0.92) / 100_000) * 100_000,
      mid:  Math.round(v / 100_000) * 100_000,
      high: Math.round((v * 1.08) / 100_000) * 100_000,
    };
  }, [form.brand, form.year, form.mileage, form.condition]);

  return (
    <div className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-3xl overflow-hidden shadow-soft">
      <div className="px-6 lg:px-10 pt-6 lg:pt-8">
        <div className="flex items-center gap-2 mb-4">
          {STEP_TITLES.map((_, i) => (
            <div key={i} className={clsx('flex-1 h-1 rounded-full transition-all', i <= step ? 'bg-brand-500' : 'bg-ink-200 dark:bg-ink-800')} />
          ))}
        </div>
        <div className="flex items-center justify-between text-xs text-ink-500 mb-6">
          <span>Step {Math.min(step + 1, STEP_TITLES.length)} of {STEP_TITLES.length}</span>
          {step > 0 && step < STEP_TITLES.length - 1 && (
            <button onClick={() => setStep((s) => s - 1)} className="font-semibold text-brand-500 hover:underline inline-flex items-center gap-1">
              <ChevronLeft size={12} /> Back
            </button>
          )}
        </div>
      </div>

      <div className="px-6 lg:px-10 pb-8 lg:pb-12">
        <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold mb-2">Instant valuation</div>
        <h2 className="text-2xl lg:text-4xl font-semibold tracking-tight">{STEP_TITLES[step].title}</h2>
        {STEP_TITLES[step].sub && (
          <p className="text-sm lg:text-base text-ink-600 dark:text-ink-400 mt-2">{STEP_TITLES[step].sub}</p>
        )}

        <div className="mt-8">
          {step === 0 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Brand">
                <select value={form.brand} onChange={(e) => update('brand', e.target.value)}
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm">
                  <option value="">Select brand</option>
                  {BRANDS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </Field>
              <Field label="Model">
                <input value={form.model} onChange={(e) => update('model', e.target.value)} placeholder="e.g. Camry"
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm" />
              </Field>
              <Field label="Year">
                <select value={form.year} onChange={(e) => update('year', e.target.value)}
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm">
                  <option value="">Select year</option>
                  {Array.from({ length: 25 }, (_, i) => 2026 - i).map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </Field>
              <Field label="Mileage (km)">
                <input type="number" value={form.mileage} onChange={(e) => update('mileage', e.target.value)} placeholder="e.g. 78000"
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm" />
              </Field>
              <Field label="Condition">
                <select value={form.condition} onChange={(e) => update('condition', e.target.value)}
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm">
                  <option>Brand New</option><option>Foreign Used</option><option>Locally Used</option>
                </select>
              </Field>
              <Field label="Transmission">
                <select value={form.transmission} onChange={(e) => update('transmission', e.target.value)}
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm">
                  <option>Automatic</option><option>Manual</option>
                </select>
              </Field>
              <Field label="Fuel">
                <select value={form.fuel} onChange={(e) => update('fuel', e.target.value)}
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm">
                  <option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option>
                </select>
              </Field>
              <Field label="Exterior colour">
                <input value={form.color} onChange={(e) => update('color', e.target.value)} placeholder="e.g. Pearl White"
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm" />
              </Field>

              <div className="sm:col-span-2 flex justify-end mt-4">
                <button onClick={() => setStep(1)}
                  disabled={!form.brand || !form.year || !form.mileage}
                  className="h-12 px-6 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-xl font-semibold text-sm inline-flex items-center gap-2 disabled:opacity-40">
                  Get instant estimate <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {step === 1 && valuation && (
            <div>
              <div className="bg-gradient-to-br from-brand-500 to-brand-600 text-white rounded-3xl p-8 lg:p-12 relative overflow-hidden">
                <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-white/10" />
                <div className="absolute -right-40 -top-40 w-[400px] h-[400px] rounded-full bg-white/5" />
                <div className="relative">
                  <div className="text-xs uppercase tracking-widest opacity-80 font-semibold">Indicative price range</div>
                  <div className="flex items-baseline gap-3 mt-3 flex-wrap">
                    <div className="text-4xl lg:text-6xl font-semibold tracking-[-0.03em]">{fmtNGN(valuation.low)}</div>
                    <div className="text-2xl lg:text-3xl opacity-70">–</div>
                    <div className="text-4xl lg:text-6xl font-semibold tracking-[-0.03em]">{fmtNGN(valuation.high)}</div>
                  </div>
                  <div className="text-sm opacity-80 mt-3">
                    Based on current market data for similar {form.year} {BRANDS.find((b) => b.id === form.brand)?.name} {form.model} listings.
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/20">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest opacity-70">Quick buy offer</div>
                      <div className="text-xl font-semibold mt-1">{fmtNGN(Math.round(valuation.low * 0.94))}</div>
                      <div className="text-[11px] opacity-70 mt-0.5">Settle same day</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest opacity-70">Consignment target</div>
                      <div className="text-xl font-semibold mt-1">{fmtNGN(valuation.mid)}</div>
                      <div className="text-[11px] opacity-70 mt-0.5">Typically sells in 7–14 days</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest opacity-70">Akinkem fee</div>
                      <div className="text-xl font-semibold mt-1">2.5%</div>
                      <div className="text-[11px] opacity-70 mt-0.5">Only on successful sale</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <button onClick={() => setStep(2)}
                  className="h-12 px-6 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-xl font-semibold text-sm inline-flex items-center gap-2">
                  Continue <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="grid md:grid-cols-2 gap-4">
                {([
                  { id: 'consignment', t: 'List on consignment', p: 'Akinkem markets your car. You get more.',     val: fmtNGN(valuation?.mid ?? 0),                              tag: 'Recommended' },
                  { id: 'instant',     t: 'Instant cash offer',  p: 'We buy it from you today. Settle same day.',  val: fmtNGN(Math.round((valuation?.low ?? 0) * 0.94)) },
                ] as const).map((o) => {
                  const active = form.sellMode === o.id;
                  return (
                    <button
                      key={o.id} onClick={() => update('sellMode', o.id)}
                      className={clsx(
                        'text-left p-6 rounded-2xl border-2 transition relative',
                        active ? 'border-brand-500 bg-brand-500/5' : 'border-ink-200 dark:border-ink-800 hover:border-ink-400',
                      )}
                    >
                      {('tag' in o) && o.tag && (
                        <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-brand-500 text-white rounded-full">
                          {o.tag}
                        </span>
                      )}
                      <div className={clsx(
                        'w-5 h-5 rounded-full border-2 mb-4 flex items-center justify-center',
                        active ? 'border-brand-500 bg-brand-500' : 'border-ink-300 dark:border-ink-700',
                      )}>
                        {active && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <div className="text-xs uppercase tracking-widest text-ink-500 font-semibold mb-1">{o.t}</div>
                      <div className="text-2xl font-semibold tracking-tight">{o.val}</div>
                      <div className="text-xs text-ink-600 dark:text-ink-400 mt-2">{o.p}</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end mt-6">
                <button onClick={() => setStep(3)}
                  className="h-12 px-6 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-xl font-semibold text-sm inline-flex items-center gap-2">
                  Continue <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name">
                <input value={form.name} onChange={(e) => update('name', e.target.value)}
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm" />
              </Field>
              <Field label="Phone (WhatsApp)">
                <input value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+234"
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm" />
              </Field>
              <Field label="Email">
                <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)}
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm" />
              </Field>
              <Field label="Inspection hub">
                <select value={form.location} onChange={(e) => update('location', e.target.value)}
                  className="w-full h-12 px-4 bg-ink-50 dark:bg-ink-950 border border-ink-200 dark:border-ink-800 rounded-xl text-sm">
                  <option>Lagos — Lekki</option>
                  <option>Lagos — Ikeja</option>
                  <option>Abuja — Wuse 2</option>
                  <option>Port Harcourt — GRA</option>
                  <option>Ibadan — Bodija</option>
                  <option>Kano — Sabon Gari</option>
                </select>
              </Field>

              <div className="sm:col-span-2 bg-ink-50 dark:bg-ink-950 rounded-xl p-4 text-xs text-ink-600 dark:text-ink-400 flex gap-3">
                <Info size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
                <div>Your inspection takes ~45 minutes and is completely free. You&apos;ll get your final, binding offer on the spot.</div>
              </div>

              <div className="sm:col-span-2 flex justify-end">
                <button onClick={() => setStep(4)}
                  disabled={!form.name || !form.phone}
                  className="h-12 px-6 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold text-sm inline-flex items-center gap-2 disabled:opacity-40">
                  Book inspection <CheckCircle size={14} />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-600 mx-auto flex items-center justify-center mb-6">
                <Check size={36} />
              </div>
              <h3 className="text-3xl font-semibold tracking-tight">
                You&apos;re booked, {form.name.split(' ')[0] || 'friend'}.
              </h3>
              <p className="text-sm text-ink-500 mt-3 max-w-md mx-auto">
                Our team at <strong>{form.location}</strong> will WhatsApp <strong>{form.phone}</strong> within the hour to confirm a time.
              </p>

              <div className="mt-8 bg-ink-50 dark:bg-ink-950 rounded-2xl p-6 max-w-md mx-auto text-left">
                <div className="text-xs uppercase tracking-widest text-ink-500 font-semibold mb-3">What to bring</div>
                <ul className="space-y-2 text-sm">
                  {['Vehicle papers (custom papers, allocation, etc.)', 'A valid ID', 'Spare key (if available)', 'Service history if you have it'].map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <Check size={14} className="text-brand-500 mt-1 flex-shrink-0" /> {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap justify-center gap-3 mt-8">
                <Link href="/" className="h-11 px-5 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-full font-semibold text-sm inline-flex items-center gap-1.5">
                  Back home <ArrowRight size={13} />
                </Link>
                <button
                  onClick={() => { setStep(0); setForm({ ...form, brand: '', model: '', year: '', mileage: '' }); }}
                  className="h-11 px-5 border border-ink-200 dark:border-ink-800 rounded-full font-semibold text-sm"
                >
                  Value another car
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">{label}</label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
