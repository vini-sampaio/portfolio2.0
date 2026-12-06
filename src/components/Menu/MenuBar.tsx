'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { site } from '@/content/site';
import { transitions } from '@/motion/presets';
import { motion as m } from '@/motion/tokens';
import { color, px } from '@/tokens/lookup';
import { HomeEye } from '../HomeEye';
import styles from './Menu.module.css';
import { MenuButton } from './MenuButton';

export type MenuState = 'default' | 'compact';

type MenuBarProps = {
  state: MenuState;
  /** Current pathname, for aria-current. */
  pathname?: string;
  /** Style guide only: forces a MenuButton state. */
  forceItemState?: 'hover' | 'focus';
  /** Defaults to the enabled items in site.nav. The style guide passes all of them to match Figma. */
  items?: readonly { id: string; label: string; href: string }[];
};

/**
 * Figma: Menu (190:7729), the visible pill. Default shows the name; compact swaps it for the
 * animated eye and the pill shrinks to fit. The resize is a Motion layout animation (transform),
 * with the border drawn as a box-shadow and radius Motion scale-corrects, so neither distorts.
 */
export function MenuBar({ state, pathname, forceItemState, items = site.nav.filter((item) => item.enabled) }: MenuBarProps) {
  const compact = state === 'compact';
  const outline = `inset 0 0 0 ${px('scale/1')}px ${color('Stroke/stroke-primary')}`;

  return (
    <motion.nav
      layout
      className={styles.bar}
      data-state={state}
      aria-label={site.menuLabel}
      style={{ boxShadow: outline, borderRadius: px('radius/xl') }}
      transition={transitions.gentle}
    >
      <motion.div layout="position" className={styles.homeWrap} transition={transitions.gentle}>
        <Link href="/" className={styles.home} aria-label={compact ? site.name : undefined}>
          <AnimatePresence mode="popLayout" initial={false}>
            {compact ? (
              <motion.span
                key="eye"
                className={styles.eye}
                initial={{ scale: m.scale.popFrom, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: m.scale.popFrom, opacity: 0 }}
                transition={{
                  scale: { duration: m.duration.base, ease: m.ease.overshoot },
                  opacity: { duration: m.duration.fast, delay: m.duration.instant },
                }}
              >
                <HomeEye />
              </motion.span>
            ) : (
              <motion.span
                key="name"
                className={styles.name}
                initial={{ opacity: 0, y: -px('gap/xs') }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -px('gap/xs') }}
                transition={{ duration: m.duration.base, ease: m.ease.standard }}
              >
                {site.name}
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </motion.div>
      <motion.ul layout="position" className={styles.pages} transition={transitions.gentle}>
        {items.map((item) => (
          <li key={item.id}>
            <MenuButton
              href={item.href}
              label={item.label}
              current={pathname === item.href}
              data-force-state={forceItemState}
            />
          </li>
        ))}
      </motion.ul>
    </motion.nav>
  );
}
