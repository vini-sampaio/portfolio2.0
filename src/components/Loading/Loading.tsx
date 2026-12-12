'use client';

import { useLenis } from 'lenis/react';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';
import { motion as m } from '@/motion/tokens';
import { HomeCurves } from '@/sections/home/HomeCurves';
import { HomeEye } from '../HomeEye';
import { playPageTransition } from '../PageTransition';
import styles from './Loading.module.css';

const key = 'site-loaded';
/** Fired on window when the loading screen has gone and the site is visible. */
export const loadedEvent = 'site:loaded';

/**
 * Runs before the first paint (in <head>): when this session has already loaded the site, mark
 * <html> so the loading screen never shows (no flash on reloads or later pages). localStorage
 * `site-loading-off` switches it off for automated tests (playwright.config.ts).
 */
export const loadingScript = `try{if(sessionStorage.getItem('${key}')||localStorage.getItem('site-loading-off'))document.documentElement.dataset.loaded=''}catch(e){}`;

/** Resolves when the image has loaded (or failed: it still counts as done). */
const imageDone = (img: HTMLImageElement) =>
  img.complete ? Promise.resolve() : new Promise<void>((r) => {
    img.addEventListener('load', () => r(), { once: true });
    img.addEventListener('error', () => r(), { once: true });
  });

/**
 * Figma: Loading (500:6458). Shown on the first visit of a session while the site loads: the
 * percentage follows the real progress (fonts, the images that load straight away, the load event),
 * easing toward it (motion.loading.follow) and taking at least motion.loading.min-duration. At 100%
 * the page transition covers the screen, the loading screen goes, and the panel reveals the site.
 * Later loads in the session skip it (loadingScript). Reduced motion: the count jumps and the
 * transition fades.
 */
export function Loading() {
  const [gone, setGone] = useState(false);
  const [shown, setShown] = useState(0);
  const lenis = useLenis();

  // smooth scroll stays off while the loading screen is up
  useEffect(() => {
    if (!lenis) return;
    if (gone || document.documentElement.hasAttribute('data-loaded')) lenis.start();
    else lenis.stop();
  }, [lenis, gone]);

  // and the page stays at the top: wheel and touch scrolling are blocked before anything else sees
  // them (window capture runs first, so smooth scroll never gets them either)
  useEffect(() => {
    if (gone || document.documentElement.hasAttribute('data-loaded')) return;
    const block = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    const options = { capture: true, passive: false };
    window.addEventListener('wheel', block, options);
    window.addEventListener('touchmove', block, options);
    return () => {
      window.removeEventListener('wheel', block, options);
      window.removeEventListener('touchmove', block, options);
    };
  }, [gone]);

  useEffect(() => {
    if (document.documentElement.hasAttribute('data-loaded')) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const images = [...document.querySelectorAll<HTMLImageElement>('main img:not([loading="lazy"])')];
    const tasks: Promise<unknown>[] = [
      document.fonts.ready,
      document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => window.addEventListener('load', r, { once: true })),
      ...images.map(imageDone),
    ];
    let done = 0;
    for (const t of tasks) void t.then(() => done++);

    const start = performance.now();
    let value = 0;
    let frame = 0;
    let finished = false;
    const tick = () => {
      const target = (done / tasks.length) * 100;
      // never faster than the minimum duration, so it reads as a count
      const cap = ((performance.now() - start) / (m.loading.minDuration * 1000)) * 100;
      value = still ? Math.min(target, cap) : value + (Math.min(target, cap) - value) * m.loading.follow;
      if (target >= 100 && cap >= 100 && value > 99.5) value = 100;
      setShown(Math.floor(value));
      if (value < 100) {
        frame = requestAnimationFrame(tick);
        return;
      }
      finished = true;
      void playPageTransition(() => {
        try {
          sessionStorage.setItem(key, '1');
        } catch {}
        // tells the page the site is visible (SkillsCards waits for it before throwing the cards)
        document.documentElement.dataset.loaded = '';
        window.dispatchEvent(new Event(loadedEvent));
        setGone(true);
      });
    };
    frame = requestAnimationFrame(tick);
    return () => {
      if (!finished) cancelAnimationFrame(frame);
    };
  }, []);

  if (gone) return null;
  const percent = site.loading.percent.replace('{n}', String(shown).padStart(2, '0'));
  return (
    <div className={styles.loading} data-loading role="progressbar" aria-label={site.loading.label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={shown}>
      <HomeCurves />
      <div className={styles.group} aria-hidden="true">
        <HomeEye className={styles.eye} />
        <p className={styles.percent}>{percent}</p>
      </div>
    </div>
  );
}
