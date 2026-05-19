'use client';

import Image from 'next/image';
import { useState } from 'react';
import clsx from 'clsx';

type Props = {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Renders a next/image with `fill`. The PARENT must be `position: relative` (or
 * absolute/fixed) with explicit dimensions (e.g. `aspect-[4/3]` or fixed w/h),
 * because `fill` makes the Image absolutely positioned. We render directly into
 * the parent without our own wrapper, alongside an optional shimmer overlay.
 */
export function ImageWithFallback({
  src, alt, className, fallbackLabel = 'Vehicle photo', sizes, priority,
}: Props) {
  const [err, setErr] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (err || !src) {
    return (
      <div className={clsx('absolute inset-0 ph-stripe bg-ink-100 dark:bg-ink-900 flex items-center justify-center', className)}>
        <div className="font-mono text-[10px] uppercase tracking-widest opacity-50">{fallbackLabel}</div>
      </div>
    );
  }

  return (
    <>
      {!loaded && <div className="absolute inset-0 img-shimmer pointer-events-none" />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? '100vw'}
        priority={priority}
        onLoad={() => setLoaded(true)}
        onError={() => setErr(true)}
        className={clsx(
          'object-cover transition-opacity duration-500',
          loaded ? 'opacity-100' : 'opacity-0',
          className,
        )}
      />
    </>
  );
}
