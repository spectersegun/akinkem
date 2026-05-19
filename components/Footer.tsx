import Link from 'next/link';
import { Twitter, Instagram, Facebook, Youtube } from 'lucide-react';
import { Logo } from './Logo';

const COLS = [
  { title: 'Marketplace', links: ['Buy a car', 'Sell a car', 'Financing', 'Inspect a car', 'Trade-in'] },
  { title: 'Company',     links: ['About', 'Press', 'Careers', 'Hubs', 'Contact'] },
  { title: 'Support',     links: ['Help center', 'Buyer protection', '7-day return', 'Warranty', 'Terms'] },
];

const SOCIALS = [
  { name: 'Twitter', Icon: Twitter },
  { name: 'Instagram', Icon: Instagram },
  { name: 'Facebook', Icon: Facebook },
  { name: 'YouTube', Icon: Youtube },
];

export function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-300 mt-20">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2 md:col-span-2">
            <Logo mono className="text-white" />
            <p className="text-sm mt-4 max-w-xs leading-relaxed">
              Nigeria&apos;s most-trusted marketplace for buying, selling, and financing premium and everyday vehicles.
            </p>
            <div className="flex gap-3 mt-6">
              {SOCIALS.map(({ name, Icon }) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="w-9 h-9 rounded-full bg-ink-800 hover:bg-brand-500 transition flex items-center justify-center"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <div className="text-xs uppercase tracking-wider text-ink-500 font-semibold mb-4">
                {col.title}
              </div>
              <ul className="flex flex-col gap-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link href="#" className="hover:text-white transition">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-ink-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-ink-500">
          <span>© 2026 Akinkem Autos. All rights reserved.</span>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-white">Privacy</Link>
            <Link href="#" className="hover:text-white">Terms</Link>
            <Link href="#" className="hover:text-white">Cookies</Link>
            <span>RC 1827381</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
