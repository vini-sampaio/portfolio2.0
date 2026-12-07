'use client';

import { forceCenter, forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, type Simulation, type SimulationLinkDatum, type SimulationNodeDatum } from 'd3-force';
import { type PointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import type { GraphLink, GraphNode } from '@/content/about';
import { motion } from '@/tokens/tokens';
import { px } from '@/tokens/lookup';
import styles from './AboutTopics.module.css';

type Node = SimulationNodeDatum & GraphNode;
type Link = SimulationLinkDatum<Node>;

const g = motion.graph;

/**
 * Obsidian-style graph (Figma annotation on the About "Obsidian graphics": FPO words, blue dots,
 * the same interactions as Obsidian). d3-force lays it out and it settles; hovering a node
 * highlights it, its links and its neighbours and dims the rest; nodes can be dragged and the graph
 * follows; the hub of the current topic grows. Positions are written to the SVG on each tick (no
 * React render per frame) and the simulation stops when settled. Reduced motion: laid out at once,
 * no settling animation. Decorative: the topics are the content.
 */
/** A small random push on every node, then a gentle reheat so the layout resettles. */
function stir(simulation: Simulation<Node, Link>) {
  for (const n of simulation.nodes()) {
    n.vx = (n.vx ?? 0) + (Math.random() - 0.5) * 2 * g.topicNudge;
    n.vy = (n.vy ?? 0) + (Math.random() - 0.5) * 2 * g.topicNudge;
  }
  simulation.alpha(Math.max(simulation.alpha(), g.topicAlpha)).restart();
}

export function SkillsGraph({ nodes, links, activeHub }: { nodes: readonly GraphNode[]; links: readonly GraphLink[]; activeHub: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const nodeEls = useRef<(SVGGElement | null)[]>([]);
  const linkEls = useRef<(SVGLineElement | null)[]>([]);
  const sim = useRef<Simulation<Node, Link> | null>(null);
  const data = useRef<{ nodes: Node[]; links: Link[] } | null>(null);
  const drag = useRef<Node | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const neighbours = useMemo(() => {
    const map = new Map<string, Set<string>>();
    for (const [a, b] of links) {
      if (!map.has(a)) map.set(a, new Set());
      if (!map.has(b)) map.set(b, new Set());
      map.get(a)!.add(b);
      map.get(b)!.add(a);
    }
    return map;
  }, [links]);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const size = { w: el.clientWidth, h: el.clientHeight };
    const simNodes: Node[] = nodes.map((n) => ({ ...n }));
    const byId = new Map(simNodes.map((n) => [n.id, n]));
    const simLinks: Link[] = links.map(([a, b]) => ({ source: byId.get(a)!, target: byId.get(b)! }));
    data.current = { nodes: simNodes, links: simLinks };
    // labels stay inside: more room sideways (labels are wide) than up and down
    const padX = px('scale/64');
    const padY = px('scale/40');
    // forces scale with the room each node gets, so a phone-sized graph packs tighter instead of
    // pushing nodes against the edges
    const fit = Math.max(0.25, Math.min(1, Math.sqrt((size.w * size.h) / simNodes.length / 25000)));

    // start each word near its hub, the hubs spread around the centre and loose words on the
    // outside, so the clusters settle apart instead of tangling
    const hubList = simNodes.filter((n) => n.hub);
    const hubIndex = new Map(hubList.map((h, i) => [h.id, i]));
    const hubOf = new Map(hubIndex);
    // only a direct link to a hub puts a word in its cluster (cross-links don't)
    for (const [a, b] of links) {
      if (hubIndex.has(a) && !hubIndex.has(b)) hubOf.set(b, hubIndex.get(a)!);
      else if (hubIndex.has(b) && !hubIndex.has(a)) hubOf.set(a, hubIndex.get(b)!);
    }
    const cx = size.w / 2;
    const cy = size.h / 2;
    const ring = Math.min(size.w, size.h) * 0.25;
    simNodes.forEach((n, i) => {
      const group = hubOf.get(n.id);
      const spread = (i * 2.399) % (Math.PI * 2);
      if (group === undefined) {
        n.x = cx + Math.cos(spread) * ring * 1.8;
        n.y = cy + Math.sin(spread) * ring * 1.8;
        return;
      }
      const angle = (group / Math.max(1, hubList.length)) * Math.PI * 2;
      const r = n.hub ? 0 : ring * 0.4;
      n.x = cx + Math.cos(angle) * ring + Math.cos(spread) * r;
      n.y = cy + Math.sin(angle) * ring + Math.sin(spread) * r;
    });

    const draw = () => {
      for (const n of simNodes) {
        n.x = Math.max(padX, Math.min(size.w - padX, n.x ?? 0));
        n.y = Math.max(padY, Math.min(size.h - padY, n.y ?? 0));
      }
      simNodes.forEach((n, i) => nodeEls.current[i]?.setAttribute('transform', `translate(${n.x} ${n.y})`));
      simLinks.forEach((l, i) => {
        const s = l.source as Node, t = l.target as Node;
        const line = linkEls.current[i];
        if (!line) return;
        line.setAttribute('x1', String(s.x));
        line.setAttribute('y1', String(s.y));
        line.setAttribute('x2', String(t.x));
        line.setAttribute('y2', String(t.y));
      });
    };

    const simulation = forceSimulation(simNodes)
      .force('link', forceLink<Node, Link>(simLinks).distance(g.linkDistance * fit))
      .force('charge', forceManyBody().strength(g.charge * fit))
      .force('collide', forceCollide(g.collide * fit))
      .force('center', forceCenter(size.w / 2, size.h / 2))
      .force('x', forceX(size.w / 2).strength(g.gravity))
      .force('y', forceY(size.h / 2).strength(g.gravity))
      .alphaDecay(g.alphaDecay)
      .on('tick', draw);
    sim.current = simulation;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      simulation.stop();
      simulation.tick(300);
      draw();
    }
    setReady(true);

    const resize = new ResizeObserver(() => {
      size.w = el.clientWidth;
      size.h = el.clientHeight;
      simulation.force('center', forceCenter(size.w / 2, size.h / 2));
      simulation.force('x', forceX(size.w / 2).strength(g.gravity));
      simulation.force('y', forceY(size.h / 2).strength(g.gravity));
      simulation.alpha(0.3).restart();
    });
    resize.observe(el);
    return () => {
      resize.disconnect();
      simulation.stop();
    };
  }, [nodes, links]);

  // a topic change stirs the graph: a small random push, then it resettles (subtler than the load)
  const firstHub = useRef(activeHub);
  useEffect(() => {
    if (activeHub === firstHub.current) return;
    firstHub.current = '';
    const simulation = sim.current;
    if (!simulation || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stir(simulation);
  }, [activeHub]);

  const point = (e: PointerEvent) => {
    const box = svg.current!.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };
  const onDown = (i: number) => (e: PointerEvent<SVGGElement>) => {
    const node = data.current?.nodes[i];
    if (!node) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = node;
    const p = point(e);
    node.fx = p.x;
    node.fy = p.y;
    sim.current?.alphaTarget(0.3).restart();
  };
  const onMove = (e: PointerEvent<SVGGElement>) => {
    const node = drag.current;
    if (!node) return;
    const p = point(e);
    node.fx = p.x;
    node.fy = p.y;
  };
  const onUp = () => {
    const node = drag.current;
    if (!node) return;
    node.fx = null;
    node.fy = null;
    drag.current = null;
    sim.current?.alphaTarget(0);
  };

  const near = focus ? neighbours.get(focus) : null;
  return (
    <svg ref={svg} className={styles.graphSvg} aria-hidden="true" focusable="false" data-ready={ready || undefined} data-focus={focus ? '' : undefined}>
      {links.map(([a, b], i) => (
        <line
          key={i}
          ref={(el) => {
            linkEls.current[i] = el;
          }}
          className={styles.link}
          data-lit={focus && (a === focus || b === focus) ? '' : undefined}
        />
      ))}
      {nodes.map((n, i) => (
        <g
          key={n.id}
          ref={(el) => {
            nodeEls.current[i] = el;
          }}
          className={styles.node}
          data-hub={n.hub || undefined}
          data-active={n.id === activeHub || undefined}
          data-lit={focus && (n.id === focus || near?.has(n.id)) ? '' : undefined}
          onPointerEnter={() => setFocus(n.id)}
          onPointerLeave={() => (drag.current ? null : setFocus(null))}
          onPointerDown={onDown(i)}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <circle r={px('scale/4')} />
          <text className={styles.label} y={px('scale/4')}>
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
