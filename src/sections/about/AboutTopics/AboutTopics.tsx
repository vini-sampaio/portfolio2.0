'use client';

import { useLenis } from 'lenis/react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { type CSSProperties, useRef, useState } from 'react';
import { about } from '@/content/about';
import { SkillsGraph } from './SkillsGraph';
import styles from './AboutTopics.module.css';

const copy = about.topics;
const total = copy.items.length;
const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Figma: Desktop-about > work-content-blocks (152:7298), Mobile-about > Skills and experience
 * (165:998). Annotation: a vertical carousel driven by scroll; each topic is tied to the graph,
 * whose main node for that topic grows while it is shown.
 * The section is as tall as one screen per topic; its card stays pinned while the page scrolls
 * through them. The dots (desktop) jump to a topic. Every topic is in the page for screen readers;
 * only the current one is visible.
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
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setIndex(Math.min(total - 1, Math.max(0, Math.floor(p * total)))));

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
              <li key={i} className={styles.topic} data-active={i === index || undefined} data-passed={i < index || undefined} data-leaving={i === prev && i !== index ? '' : undefined}>
                <p className={styles.counter}>{copy.counter.replace('{n}', pad(i + 1)).replace('{total}', pad(total))}</p>
                <h2 className={styles.title}>{item.title}</h2>
                <p className={styles.body}>{item.body}</p>
              </li>
            ))}
          </ol>
          <div className={styles.graph}>
            <SkillsGraph nodes={copy.graph.nodes} links={copy.graph.links} activeHub={copy.items[index].hub} />
          </div>
        </div>
      </div>
    </section>
  );
}
