'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { registerProximity } from './proximityController';

/**
 * A container whose <Letters> respond to pointer proximity (weight, width, scale, letter spacing).
 * Reusable for any title: resting values come from the text's own CSS. Decorative copy only:
 * it is aria-hidden, so render the accessible text separately (e.g. a visually-hidden span).
 */
export function ProximityText({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => (ref.current ? registerProximity(ref.current) : undefined), []);
  return (
    <span ref={ref} className={className} aria-hidden="true" data-proximity>
      {children}
    </span>
  );
}
