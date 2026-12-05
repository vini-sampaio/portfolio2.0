/**
 * Frame-rate independent smoothing. `factor` is the share of the remaining distance
 * covered per 60fps frame (e.g. 0.18), so the feel is the same at 60, 120 or 144Hz.
 */
export function damp(current: number, target: number, factor: number, deltaMs: number): number {
  const t = 1 - Math.pow(1 - factor, deltaMs / (1000 / 60));
  return current + (target - current) * t;
}
