'use client';

import { cancelFrame, frame, type FrameData } from 'motion';
import { useEffect, useRef } from 'react';

/**
 * Runs `step` on Motion's shared frame loop (one requestAnimationFrame for the whole site).
 * Return false from `step` to stop until `wake()` is called again, so settled effects cost nothing.
 * Read layout in `step` via frame.read and write styles via frame.render to avoid layout thrashing.
 */
export function useFrameLoop(step: (data: FrameData) => boolean | void) {
  const stepRef = useRef(step);
  const running = useRef(false);
  const tickRef = useRef<((data: FrameData) => void) | null>(null);

  useEffect(() => {
    stepRef.current = step;
  });

  useEffect(() => {
    const tick = (data: FrameData) => {
      if (stepRef.current(data) === false) {
        running.current = false;
        cancelFrame(tick);
      }
    };
    tickRef.current = tick;
    return () => {
      cancelFrame(tick);
      running.current = false;
    };
  }, []);

  return function wake() {
    if (running.current || !tickRef.current) return;
    running.current = true;
    frame.update(tickRef.current, true);
  };
}
