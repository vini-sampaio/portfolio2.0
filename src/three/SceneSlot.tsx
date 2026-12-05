/**
 * Placeholder for the 3D slot (Phase "later"). Any section will be able to render
 * <SceneSlot scene={...} poster={...} /> as a layer behind or inside its content:
 * - the scene is loaded with next/dynamic (no SSR) and mounted only when near the viewport
 * - frameloop "demand" when idle, a static poster under reduced motion or without WebGL
 * React Three Fiber and drei are installed when the first scene is built. See docs/MOTION.md.
 */
export {};
