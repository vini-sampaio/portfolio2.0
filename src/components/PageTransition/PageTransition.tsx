'use client';

import { animate } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { motion as m } from '@/motion/tokens';
import styles from './PageTransition.module.css';

const t = m.pageTransition;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));
// links to files are downloads, not pages
const isFile = (path: string) => /\.[a-z0-9]{2,5}$/i.test(path);

// the mounted panel, so other parts of the site (the Loading screen) can play the same transition
let mountedPanel: HTMLDivElement | null = null;
let playing = false;

/**
 * Plays the transition: the panel covers the screen, `underneath` runs (navigate, remove the loading
 * screen...), then the panel leaves. Reduced motion: a short fade. Resolves when the panel is gone.
 */
export async function playPageTransition(underneath: () => void | Promise<void>) {
  const el = mountedPanel;
  if (!el || playing) {
    await underneath();
    return;
  }
  playing = true;
  const fade = reduced();
  el.dataset.active = '';
  if (fade) {
    el.style.transform = 'none';
    await animate(el, { opacity: [0, 1] }, { duration: t.fade });
  } else {
    el.style.opacity = '1';
    await animate(el, { y: ['100%', '0%'] }, { duration: t.cover, ease: m.ease.cover });
  }
  await underneath();
  await nextFrame();
  await nextFrame();
  if (fade) await animate(el, { opacity: [1, 0] }, { duration: t.fade });
  else await animate(el, { y: ['0%', '-100%'] }, { duration: t.uncover, ease: m.ease.uncover });
  delete el.dataset.active;
  el.style.transform = '';
  el.style.opacity = '';
  playing = false;
}

/**
 * Transition between pages (review, after marimba.design): a black panel slides up from the
 * bottom and covers the screen, the next page renders under it, then the panel keeps going up and
 * off the top. Runs on internal link clicks only: same-page #anchors, new tabs, downloads, external
 * links, modified clicks and back/forward navigate as usual. Reduced motion: a short fade.
 * The click is intercepted in the capture phase (next/link skips a click that is defaultPrevented)
 * and the navigation goes through the router once the screen is covered.
 */
export function PageTransition() {
  const panel = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  // resolves when the new page is in place
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => {
    arrived.current?.();
  }, [pathname]);

  useEffect(() => {
    mountedPanel = panel.current;
    return () => {
      mountedPanel = null;
    };
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || isFile(url.pathname)) return;
      // same page (an anchor or a reload of the same URL): no transition
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      if (!panel.current) return;
      e.preventDefault();
      if (playing) return;
      const href = url.pathname + url.search + url.hash;
      void playPageTransition(async () => {
        // navigate under the panel and wait for the new page (or give up after a while)
        const done = new Promise<void>((resolve) => {
          arrived.current = () => {
            if (window.location.pathname === url.pathname) resolve();
          };
          setTimeout(resolve, 4000);
        });
        router.push(href);
        await done;
        arrived.current = null;
      });
    };

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, [router]);

  return <div ref={panel} className={styles.panel} aria-hidden="true" data-page-transition />;
}
