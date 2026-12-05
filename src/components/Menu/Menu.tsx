'use client';

import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useLayoutEffect, useRef, useState } from 'react';
import styles from './Menu.module.css';
import { MenuBar, type MenuState } from './MenuBar';

/**
 * Figma: Menu (190:7729) with its sticky behaviour (annotation on the homepage Menu).
 * - Fixed and centred. It starts at --menu-start (a page can set it, e.g. the home hero;
 *   default is the stuck position) and rides up with the page until it sticks at the stick offset.
 *   Movement is a transform, measured from CSS so nothing is hardcoded here.
 * - Once stuck and scrolled, it turns compact; scrolling back to the top reverses it.
 */
export function Menu() {
  const root = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const travel = useMotionValue(0);
  const y = useTransform(() => -Math.min(scrollY.get(), travel.get()));
  const [state, setState] = useState<MenuState>('default');

  const update = (scroll: number) => {
    const stuck = scroll >= travel.get();
    setState(stuck && scroll > 0 ? 'compact' : 'default');
  };

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const style = getComputedStyle(el);
      const start = parseFloat(style.getPropertyValue('top'));
      const stick = parseFloat(style.getPropertyValue('--menu-stick-px')) || 0;
      travel.set(Math.max(0, start - stick));
      update(window.scrollY);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
    // pathname: a new page may set a different --menu-start
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useMotionValueEvent(scrollY, 'change', update);

  return (
    <motion.header ref={root} className={styles.root} style={{ y }}>
      <MenuBar state={state} pathname={pathname} />
    </motion.header>
  );
}

/** Reserves the space the stuck Menu covers, for pages without a hero under it. */
export function MenuSpacer() {
  return <div className={styles.spacer} aria-hidden="true" />;
}
