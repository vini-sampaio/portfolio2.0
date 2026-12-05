import { cancelFrame, frame } from 'motion';
import { damp } from '@/motion/damp';
import { motion } from '@/tokens/tokens';

/**
 * One controller for every eye on the page (hero eyes, menu eye): one pointer listener,
 * one frame loop on Motion's shared rAF. Each frame reads every eye's rect first, then
 * writes transforms, so layout runs once per frame. The loop stops when everything settles.
 *
 * Behaviour (Figma annotation on _home_eye, values in tokens/code-tokens.json motion.eye):
 * - each pupil aims from its own eye's centre, so eyes go cross-eyed with the pointer between them
 * - travel follows an ellipse (travelX of the width, travelY of the height), full at fullTravel eye-widths away
 * - after idleDelay ms without pointer movement (from page load too) the iris shrinks and pupils recentre slowly
 * - reduced motion: snap, no easing
 */

const e = motion.eye;
const SETTLED = 0.01;

type Eye = { el: SVGSVGElement; pupil: SVGGElement; vbW: number; vbH: number; x: number; y: number; tx: number; ty: number; rect?: DOMRect };

const eyes = new Set<Eye>();
let pointer: { x: number; y: number } | null = null;
let idle = false;
let running = false;
let idleTimer: ReturnType<typeof setTimeout> | undefined;
let reduce = false;
let lastTime = 0;
let listening = false;

function setIdle(value: boolean) {
  if (idle === value) return;
  idle = value;
  document.documentElement.toggleAttribute('data-eye-idle', value);
}

function scheduleIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    setIdle(true);
    wake();
  }, e.idleDelay);
}

function onPointer(ev: PointerEvent) {
  pointer = { x: ev.clientX, y: ev.clientY };
  setIdle(false);
  scheduleIdle();
  wake();
}

function read() {
  for (const eye of eyes) eye.rect = eye.el.getBoundingClientRect();
}

function update() {
  const now = performance.now();
  const delta = lastTime ? Math.min(now - lastTime, 100) : 1000 / 60;
  lastTime = now;
  let moving = false;
  for (const eye of eyes) {
    const r = eye.rect;
    if (!r || r.width === 0) continue;
    if (idle || !pointer) {
      eye.tx = 0;
      eye.ty = 0;
    } else {
      const dx = pointer.x - (r.left + r.width / 2);
      const dy = pointer.y - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy);
      const strength = Math.min(1, dist / (e.fullTravel * r.width));
      const ux = dist ? dx / dist : 0;
      const uy = dist ? dy / dist : 0;
      eye.tx = ux * strength * e.travelX * eye.vbW;
      eye.ty = uy * strength * e.travelY * eye.vbH;
    }
    const factor = idle ? e.return : e.follow;
    eye.x = reduce ? eye.tx : damp(eye.x, eye.tx, factor, delta);
    eye.y = reduce ? eye.ty : damp(eye.y, eye.ty, factor, delta);
    if (Math.abs(eye.x - eye.tx) > SETTLED || Math.abs(eye.y - eye.ty) > SETTLED) moving = true;
  }
  return moving;
}

function render() {
  for (const eye of eyes) eye.pupil.style.transform = `translate(${eye.x}px, ${eye.y}px)`;
}

const readStep = () => read();
const updateStep = () => {
  // keep running while anything moves; a pointer move restarts the loop
  if (!update()) {
    render();
    stop();
  }
};
const renderStep = () => render();

function wake() {
  if (running || eyes.size === 0) return;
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

const onScrollOrResize = () => wake();

function listen() {
  if (listening) return;
  listening = true;
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('pointerdown', onPointer, { passive: true });
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);
  scheduleIdle();
}

function unlisten() {
  listening = false;
  window.removeEventListener('pointermove', onPointer);
  window.removeEventListener('pointerdown', onPointer);
  window.removeEventListener('scroll', onScrollOrResize);
  window.removeEventListener('resize', onScrollOrResize);
  clearTimeout(idleTimer);
  stop();
}

export function registerEye(el: SVGSVGElement, pupil: SVGGElement) {
  const vb = el.viewBox.baseVal;
  const eye: Eye = { el, pupil, vbW: vb.width, vbH: vb.height, x: 0, y: 0, tx: 0, ty: 0 };
  eyes.add(eye);
  listen();
  wake();
  return () => {
    eyes.delete(eye);
    if (eyes.size === 0) unlisten();
  };
}
