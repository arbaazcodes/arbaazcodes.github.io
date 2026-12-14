/**
 * Ambient background — a single fixed, static gradient layer.
 * Painted once; no blur filters or animation, so scrolling stays cheap.
 */
export function AmbientBackground() {
  return <div aria-hidden className="ambient-bg" />;
}

export default AmbientBackground;
