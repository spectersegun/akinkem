'use client';

import { useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import type { Car } from '@/lib/types';
import { useAppStore } from '@/lib/store';
import { fmtNGN, fmtUSD } from '@/lib/format';

export function LoanCalculator({ car }: { car: Car }) {
  const currency = useAppStore((s) => s.currency);
  const [down, setDown] = useState(40);   // %
  const [term, setTerm] = useState(36);   // months
  const [rate, setRate] = useState(18);   // % APR

  const principal = car.priceNGN * (1 - down / 100);
  const monthlyRate = rate / 100 / 12;
  const monthly =
    monthlyRate === 0
      ? principal / term
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) /
        (Math.pow(1 + monthlyRate, term) - 1);
  const totalInterest = monthly * term - principal;

  const fmt = currency === 'NGN' ? fmtNGN : (n: number) => fmtUSD(n / 1625);

  return (
    <div className="bg-gradient-to-br from-ink-950 to-ink-900 text-white rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-1">
        <Zap size={14} className="text-brand-300" />
        <div className="text-xs text-ink-300 uppercase tracking-wider font-semibold">Loan estimator</div>
      </div>
      <div className="flex items-baseline gap-2 mb-5">
        <div className="text-3xl font-semibold tracking-tight">{fmt(monthly)}</div>
        <div className="text-sm text-ink-400">/month</div>
      </div>

      <div className="space-y-4">
        <SliderRow label="Down payment" valueLabel={`${down}% · ${fmt((car.priceNGN * down) / 100)}`}>
          <input type="range" min={20} max={80} step={5} value={down} onChange={(e) => setDown(+e.target.value)} />
        </SliderRow>
        <SliderRow label="Term" valueLabel={`${term} months`}>
          <input type="range" min={12} max={60} step={6} value={term} onChange={(e) => setTerm(+e.target.value)} />
        </SliderRow>
        <SliderRow label="Interest rate" valueLabel={`${rate}% APR`}>
          <input type="range" min={12} max={30} step={0.5} value={rate} onChange={(e) => setRate(+e.target.value)} />
        </SliderRow>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-ink-800 text-xs">
        <div>
          <div className="text-ink-400">Loan amount</div>
          <div className="font-semibold mt-0.5">{fmt(principal)}</div>
        </div>
        <div>
          <div className="text-ink-400">Total interest</div>
          <div className="font-semibold mt-0.5">{fmt(totalInterest)}</div>
        </div>
      </div>

      <button className="w-full mt-5 h-11 bg-white text-ink-950 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-1.5">
        Apply for this loan <ArrowRight size={14} />
      </button>
      <div className="text-[10px] text-ink-500 text-center mt-2">
        Indicative. Final terms subject to credit check.
      </div>
    </div>
  );
}

function SliderRow({ label, valueLabel, children }: { label: string; valueLabel: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="text-ink-400">{label}</span>
        <span className="font-semibold">{valueLabel}</span>
      </div>
      {children}
    </div>
  );
}
