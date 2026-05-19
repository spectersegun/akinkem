import clsx from 'clsx';

export function Logo({ size = 32, mono = false, className }: { size?: number; mono?: boolean; className?: string }) {
  const fg = mono ? 'currentColor' : '#5328D3';
  return (
    <div className={clsx('flex items-center gap-2.5', className)}>
      <svg width={size} height={size} viewBox="0 0 64 64" className="flex-shrink-0" aria-hidden>
        <rect width="64" height="64" rx="14" fill={fg} />
        <path
          d="M20 46 L32 18 L44 46 M24 38 L40 38"
          stroke="white"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-bold tracking-tight text-[15px]">Akinkem</span>
        <span className="text-[9px] tracking-[0.22em] opacity-60 mt-0.5 font-medium">A U T O S</span>
      </div>
    </div>
  );
}
