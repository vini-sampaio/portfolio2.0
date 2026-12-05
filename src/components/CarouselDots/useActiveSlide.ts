'use client';

import { type RefObject, useEffect, useState } from 'react';

/** Index of the slide most in view inside a horizontal scroll track (its children are the slides). */
export function useActiveSlide(track: RefObject<HTMLElement | null>, count: number) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const slides = [...list.children] as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(slides.indexOf(entry.target as HTMLElement));
      },
      { root: list, threshold: 0.6 },
    );
    for (const slide of slides) observer.observe(slide);
    return () => observer.disconnect();
  }, [track, count]);
  return active;
}
