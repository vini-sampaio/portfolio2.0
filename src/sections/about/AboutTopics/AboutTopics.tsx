'use client';

import { useLenis } from 'lenis/react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { breakpoints, motion } from '@/tokens/tokens';
import { about } from '@/content/about';
import dynamic from 'next/dynamic';
import styles from './AboutTopics.module.css';

// the graph (and d3-force) is its own chunk, fetched only once the graph area is reached
const SkillsGraph = dynamic(() => import('./SkillsGraph').then((m) => m.SkillsGraph), { ssr: false });

const copy = about.topics;
const total = copy.items.length;
const pad = (n: number) => String(n).padStart(2, '0');

const desktopQuery = `(min-width: ${breakpoints.desktop}px)`;
const isDesktop = () => typeof window !== 'undefined' && window.matchMedia(desktopQuery).matches;

/**
 * Figma: work-content-blocks (desktop 415:5855), Mobile-about > Skills and experience (165:998).
 * Each topic is tied to the graph: the hub of the current topic grows and its word highlights.
 * Desktop: the topic blocks scroll normally in a column and the graph sticks beside them; the
 * current topic is the block crossing the middle of the screen. The section slides up over the
 * hero (StickyStage on the page).
 * Mobile: a pinned card, one screen of scroll per topic, topics slide in one by one.
 * Every topic is in the page for screen readers. The graph loads (code and layout) only once its
 * area scrolls into view, then starts after motion.graph.start-delay (1s), so it settles in front of the viewer.
 */
export function AboutTopics() {
  const section = useRef<HTMLElement>(null);
  const [index, setIndexState] = useState(0);
  // the topic that just left, so it can slide out (like the About brands gallery)
  const [prev, setPrev] = useState(-1);
  const setIndex = (next: number | ((i: number) => number)) =>
    setIndexState((cur) => {
      const n = typeof next === 'function' ? next(cur) : next;
      if (n !== cur) setPrev(cur);
      return n;
    });
  const graphArea = useRef<HTMLDivElement>(null);
  const [graphReached, setGraphReached] = useState(false);
  useEffect(() => {
    const el = graphArea.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        // a beat before it starts (motion.graph.start-delay)
        timer = setTimeout(() => setGraphReached(true), motion.graph.startDelay);
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!isDesktop()) setIndex(Math.min(total - 1, Math.max(0, Math.floor(p * total))));
  });

  // desktop: the block crossing the middle of the screen is the current topic
  useEffect(() => {
    const blocks = section.current?.querySelectorAll<HTMLElement>('[data-topic]');
    if (!blocks?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!isDesktop()) return;
        for (const e of entries) if (e.isIntersecting) setIndex(Number((e.target as HTMLElement).dataset.topic));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    blocks.forEach((b) => observer.observe(b));
    return () => observer.disconnect();
  }, []);

  const goTo = (i: number) => {
    const el = section.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / total) * range;
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top });
  };

  return (
    <section ref={section} className={styles.topics} data-section="about-topics" aria-label={copy.label} style={{ '--_steps': total } as CSSProperties}>
      <div className={styles.pin}>
        <div className={styles.card} data-card>
          <div className={styles.dots}>
            {copy.items.map((item, i) => (
              <button
                key={i}
                type="button"
                className={styles.dot}
                data-active={i === index || undefined}
                aria-current={i === index || undefined}
                aria-label={copy.dotLabel.replace('{n}', String(i + 1)).replace('{title}', item.title)}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <ol className={styles.list}>
            {copy.items.map((item, i) => (
              <li key={i} className={styles.topic} data-topic={i} data-active={i === index || undefined} data-passed={i < index || undefined} data-leaving={i === prev && i !== index ? '' : undefined}>
                <p className={styles.counter}>{copy.counter.replace('{n}', pad(i + 1)).replace('{total}', pad(total))}</p>
                <h2 className={styles.title}>{item.title}</h2>
                <p className={styles.body}>{item.body}</p>
              </li>
            ))}
          </ol>
          <div className={styles.graph}>
            <div ref={graphArea} className={styles.graphStick} data-graph-area>
              {graphReached && <SkillsGraph nodes={copy.graph.nodes} links={copy.graph.links} activeHub={copy.items[index].hub} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
