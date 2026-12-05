'use client';

import { motion as Motion } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';
import { styleguide as copy } from '@/content/styleguide';
import { transitions } from '@/motion/presets';
import { motionTokens } from '@/tokens/tokens';
import { Subsection } from '../Section';
import { fmt } from '../format';
import styles from '../Styleguide.module.css';

const l = copy.labels;
const m = copy.sections.motion;
const STAGGER_ITEMS = Array.from({ length: 8 }, (_, i) => i);

/** Distance a dot travels inside its track, measured so demos work at any width. */
function useTravel() {
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const dot = el.firstElementChild as HTMLElement | null;
      setTravel(el.clientWidth - (dot?.offsetWidth ?? 0));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { track, travel };
}

function curvePath([x1, y1, x2, y2]: readonly number[]) {
  // viewBox 0 0 100 100 with y flipped; overshoot curves extend past the box
  return `M0 100 C ${x1 * 100} ${100 - y1 * 100}, ${x2 * 100} ${100 - y2 * 100}, 100 0`;
}

function PlayButton({ played, onClick }: { played: boolean; onClick: () => void }) {
  return (
    <button type="button" className={styles.playButton} onClick={onClick} aria-pressed={played}>
      {played ? l.reset : l.play}
    </button>
  );
}

function DurationRow({ name, cssVar, ms }: { name: string; cssVar: string; ms: number }) {
  const [played, setPlayed] = useState(false);
  const { track, travel } = useTravel();
  return (
    <li className={styles.motionRow}>
      <span className={styles.swatchName}>{name}</span>
      <code className={styles.code}>{cssVar}</code>
      <span className={styles.meta}>{fmt.ms(ms)}</span>
      <div ref={track} className={styles.track}>
        <span
          className={styles.dot}
          style={{ transform: `translateX(${played ? travel : 0}px)`, transitionDuration: `var(${cssVar})` }}
        />
      </div>
      <PlayButton played={played} onClick={() => setPlayed((p) => !p)} />
    </li>
  );
}

function EaseRow({ name, cssVar, points }: { name: string; cssVar: string; points: readonly number[] }) {
  const [played, setPlayed] = useState(false);
  const { track, travel } = useTravel();
  return (
    <li className={styles.motionRow}>
      <span className={styles.swatchName}>{name}</span>
      <code className={styles.code}>{cssVar}</code>
      <svg className={styles.curve} viewBox="-10 -30 120 160" aria-hidden="true">
        <path className={styles.curveBox} d="M0 0 H100 V100 H0 Z" />
        <path className={styles.curveLine} d={curvePath(points)} />
      </svg>
      <div ref={track} className={styles.track}>
        <span
          className={styles.dot}
          style={{
            transform: `translateX(${played ? travel : 0}px)`,
            transitionDuration: 'var(--duration-slow)',
            transitionTimingFunction: `var(${cssVar})`,
          }}
        />
      </div>
      <PlayButton played={played} onClick={() => setPlayed((p) => !p)} />
    </li>
  );
}

function SpringRow({ name, stiffness, damping, mass }: { name: string; stiffness: number; damping: number; mass: number }) {
  const [played, setPlayed] = useState(false);
  const { track, travel } = useTravel();
  return (
    <li className={styles.motionRow}>
      <span className={styles.swatchName}>{name}</span>
      <code className={styles.code}>{fmt.springPath(name)}</code>
      <span className={styles.meta}>{fmt.spring({ stiffness, damping, mass })}</span>
      <div ref={track} className={styles.track}>
        <Motion.span
          className={styles.dot}
          animate={{ x: played ? travel : 0 }}
          transition={{ type: 'spring', stiffness, damping, mass }}
        />
      </div>
      <PlayButton played={played} onClick={() => setPlayed((p) => !p)} />
    </li>
  );
}

function StaggerRow({ name, cssVar, seconds }: { name: string; cssVar: string; seconds: number }) {
  const [run, setRun] = useState(0);
  return (
    <li className={styles.motionRow}>
      <span className={styles.swatchName}>{name}</span>
      <code className={styles.code}>{cssVar}</code>
      <span className={styles.meta}>{fmt.seconds(seconds)}</span>
      <Motion.div
        key={run}
        className={styles.staggerRow}
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: seconds } } }}
      >
        {STAGGER_ITEMS.map((i) => (
          <Motion.span
            key={i}
            className={styles.staggerItem}
            variants={{ hidden: { opacity: 0, scale: 0.4 }, visible: { opacity: 1, scale: 1 } }}
            transition={transitions.playful}
          />
        ))}
      </Motion.div>
      <button type="button" className={styles.playButton} onClick={() => setRun((r) => r + 1)}>
        {l.replay}
      </button>
    </li>
  );
}

export function MotionSection() {
  return (
    <>
      {/* shown by CSS under reduced motion, so server and client render the same markup */}
      <p className={styles.reducedMotionNote}>{l.reducedMotion}</p>
      <Subsection title={m.duration}>
        <ul className={styles.motionList}>
          {motionTokens.duration.map((d) => (
            <DurationRow key={d.name} {...d} />
          ))}
        </ul>
      </Subsection>
      <Subsection title={m.ease}>
        <ul className={styles.motionList}>
          {motionTokens.ease.map((e) => (
            <EaseRow key={e.name} {...e} />
          ))}
        </ul>
      </Subsection>
      <Subsection title={m.spring}>
        <ul className={styles.motionList}>
          {motionTokens.spring.map((s) => (
            <SpringRow key={s.name} {...s} />
          ))}
        </ul>
      </Subsection>
      <Subsection title={m.stagger}>
        <ul className={styles.motionList}>
          {motionTokens.stagger.map((s) => (
            <StaggerRow key={s.name} {...s} />
          ))}
        </ul>
      </Subsection>
    </>
  );
}
