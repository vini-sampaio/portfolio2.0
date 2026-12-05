'use client';

import { ReactLenis, type LenisRef } from 'lenis/react';
import { cancelFrame, frame, type FrameData } from 'motion';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';
import { motion as m } from './tokens';
import { transitions } from './presets';

/**
 * Site-wide motion setup:
 * - MotionConfig reducedMotion="user": under prefers-reduced-motion, Motion skips transform
 *   and layout animation and keeps opacity, which is the calm fallback.
 * - Lenis smooth scroll driven by Motion's frame loop (one rAF). Off under reduced motion.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    if (reduce) return;
    const update = (data: FrameData) => lenisRef.current?.lenis?.raf(data.timestamp);
    frame.update(update, true);
    return () => cancelFrame(update);
  }, [reduce]);

  return (
    <MotionConfig reducedMotion="user" transition={transitions.snappy}>
      {reduce ? (
        children
      ) : (
        <ReactLenis
          root
          ref={lenisRef}
          options={{ autoRaf: false, anchors: true, lerp: m.smoothScroll.lerp, wheelMultiplier: m.smoothScroll.wheelMultiplier }}
        >
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
