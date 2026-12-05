import { cancelFrame, frame } from 'motion';
import { damp } from '@/motion/damp';
import { motion } from '@/tokens/tokens';

/**
 * One controller for every proximity text on the page ([data-proximity]): one pointer listener,
 * one frame loop on Motion's shared rAF. Each frame reads every letter's rect first, then writes,
 * so layout runs once per frame. The loop stops when every letter has settled.
 *
 * Behaviour (Figma annotation on the home hero title, values in motion.proximity):
 * - each letter's pull is a linear falloff of the pointer distance to its centre, out to
 *   radius em of the text size
 * - full pull: wght from the resting weight to weightMax, wdth from the resting width to
 *   widthMax, scale to scaleMax, letter spacing tightened by tracking em from its resting value
 *   (resting values are read from each text's own CSS, so any style works)
 * - smoothing: follow per 60fps frame (frame-rate independent); reduced motion: no easing
 * - updates on scroll and resize; releases on touch end and when the pointer leaves the window
 *
 * Animating font axes and letter spacing is a documented exception to "transform and opacity
 * only" (docs/MOTION.md).
 */

const p = motion.proximity;
const SETTLED = 0.002;

type Letter = { el: HTMLElement; t: number; target: number; cx: number; cy: number; styled: boolean };
type Rest = { size: number; weight: number; width: number; spacing: number; visible: boolean };
type Group = { root: HTMLElement; letters: Letter[]; rest: Rest };

const groups = new Set<Group>();
let pointer: { x: number; y: number } | null = null;
let running = false;
let listening = false;
let reduce = false;
let lastTime = 0;

function read() {
  for (const g of groups) {
    const box = g.root.getBoundingClientRect();
    const style = getComputedStyle(g.root);
    const size = parseFloat(style.fontSize);
    g.rest = {
      size,
      weight: parseFloat(style.fontWeight) || 400,
      width: parseFloat(style.fontStretch) || 100,
      spacing: parseFloat(style.letterSpacing) || 0,
      visible: box.width > 0 && box.bottom > 0 && box.top < window.innerHeight,
    };
    if (!g.rest.visible) continue;
    for (const l of g.letters) {
      const r = l.el.getBoundingClientRect();
      l.cx = r.left + r.width / 2;
      l.cy = r.top + r.height / 2;
    }
  }
}

function update() {
  const now = performance.now();
  const delta = lastTime ? Math.min(now - lastTime, 100) : 1000 / 60;
  lastTime = now;
  let moving = false;
  for (const g of groups) {
    const radius = p.radius * g.rest.size;
    for (const l of g.letters) {
      if (!pointer || !g.rest.visible) l.target = 0;
      else {
        const dist = Math.hypot(pointer.x - l.cx, pointer.y - l.cy);
        l.target = Math.max(0, 1 - dist / radius);
      }
      l.t = reduce ? l.target : damp(l.t, l.target, p.follow, delta);
      if (Math.abs(l.t - l.target) > SETTLED) moving = true;
      else l.t = l.target;
    }
  }
  return moving;
}

function render() {
  for (const g of groups) {
    const { size, weight, width, spacing } = g.rest;
    for (const l of g.letters) {
      if (l.t <= 0) {
        if (l.styled) {
          l.el.removeAttribute('style');
          l.styled = false;
        }
        continue;
      }
      const t = l.t;
      l.el.style.fontVariationSettings = `"wght" ${weight + (p.weightMax - weight) * t}, "wdth" ${width + (p.widthMax - width) * t}`;
      l.el.style.letterSpacing = `${spacing + p.tracking * size * t}px`;
      l.el.style.transform = `scale(${1 + (p.scaleMax - 1) * t})`;
      l.styled = true;
    }
  }
}

const readStep = () => read();
const updateStep = () => {
  if (!update()) {
    render();
    stop();
  }
};
const renderStep = () => render();

function wake() {
  if (running || groups.size === 0) return;
  running = true;
  lastTime = 0;
  frame.read(readStep, true);
  frame.update(updateStep, true);
  frame.render(renderStep, true);
}

function stop() {
  running = false;
  cancelFrame(readStep);
  cancelFrame(updateStep);
  cancelFrame(renderStep);
}

function onPointer(ev: PointerEvent) {
  pointer = { x: ev.clientX, y: ev.clientY };
  wake();
}

function release() {
  pointer = null;
  wake();
}

function onLeave(ev: PointerEvent) {
  // leaving the window (not just moving between elements)
  if (!ev.relatedTarget) release();
}

const onScrollOrResize = () => wake();

function listen() {
  if (listening) return;
  listening = true;
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('pointerdown', onPointer, { passive: true });
  window.addEventListener('touchend', release, { passive: true });
  window.addEventListener('touchcancel', release, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  window.addEventListener('blur', release);
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);
}

function unlisten() {
  listening = false;
  window.removeEventListener('pointermove', onPointer);
  window.removeEventListener('pointerdown', onPointer);
  window.removeEventListener('touchend', release);
  window.removeEventListener('touchcancel', release);
  document.documentElement.removeEventListener('pointerleave', onLeave);
  window.removeEventListener('blur', release);
  window.removeEventListener('scroll', onScrollOrResize);
  window.removeEventListener('resize', onScrollOrResize);
  stop();
}

/** Registers every [data-letter] inside root. Returns the cleanup. */
export function registerProximity(root: HTMLElement) {
  const letters = [...root.querySelectorAll<HTMLElement>('[data-letter]')].map((el) => ({ el, t: 0, target: 0, cx: 0, cy: 0, styled: false }));
  const group: Group = { root, letters, rest: { size: 0, weight: 400, width: 100, spacing: 0, visible: false } };
  groups.add(group);
  listen();
  wake();
  return () => {
    groups.delete(group);
    for (const l of letters) l.el.removeAttribute('style');
    if (groups.size === 0) unlisten();
  };
}
