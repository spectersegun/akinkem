'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const ITEMS = [
  { q: 'Does the inspection cost anything?',          a: 'No. Inspections are completely free, regardless of whether you list with us afterwards. You can walk in, get a number, and walk away.' },
  { q: 'How long does the inspection take?',          a: 'Roughly 45 minutes. We check the engine, drivetrain, brakes, electronics, body & paint, tyres, interior, and your documentation.' },
  { q: 'When do I get paid?',                          a: 'If you choose Instant Cash, we settle to your bank account the same day after inspection. For consignment, you\'re paid within 24 hours of the buyer\'s funds clearing.' },
  { q: 'What if my car doesn\'t sell on consignment?', a: 'You owe nothing. There are no listing fees — we only earn a 2.5% commission on successful sales. You can withdraw your listing anytime.' },
  { q: 'Can I sell a car with a loan still on it?',   a: 'Yes. We work directly with your bank to settle the outstanding loan from the sale proceeds and pay the balance to you.' },
  { q: 'Do you take cars in any condition?',          a: 'We list everything from showroom-fresh to high-mileage daily drivers. Some heavily damaged vehicles may be referred to our auction partners instead.' },
];

export function SellFAQ() {
  const [open, setOpen] = useState<number>(0);
  return (
    <div className="flex flex-col gap-2">
      {ITEMS.map((f, i) => (
        <div key={f.q} className="bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 rounded-2xl overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
          >
            <span className="font-semibold">{f.q}</span>
            <span className={`w-8 h-8 rounded-full bg-ink-100 dark:bg-ink-800 flex items-center justify-center transition-transform ${open === i ? 'rotate-180' : ''}`}>
              <ChevronDown size={14} />
            </span>
          </button>
          {open === i && (
            <div className="px-6 pb-6 text-sm text-ink-600 dark:text-ink-400 leading-relaxed">{f.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}
