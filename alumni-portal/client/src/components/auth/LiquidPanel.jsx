import { useEffect, useRef } from 'react';

// The white panel on the auth card is one SVG path. When the route flips between
// login and register we pull it back into its edge, then push it out on the other side.
const W = 1000;
const H = 640;
const ROWS = 22;
const DURATION = 1100;

const ys = Array.from({ length: ROWS + 1 }, (_, i) => (i / ROWS) * H);

// how far the panel reaches into the card at a given height (gives the S-shaped edge)
const reach = (y) => 560 + 64 * Math.sin(y / 96 + 0.7) + 26 * Math.sin(y / 41 + 2.1);

// every row lags a little behind its neighbour, which is what makes the edge look liquid
const lag = ys.map((_, i) => 0.5 + 0.5 * Math.sin(i * 0.62 + 1.1));

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Catmull-Rom points -> cubic bezier segments
function smooth(points) {
  let d = '';
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

// progress p: 0 = resting on the `from` side, 1 = resting on the `to` side
function pathFor(from, to, p) {
  const retreating = p < 0.5;
  const q = retreating ? p * 2 : (p - 0.5) * 2;
  const onLeft = (retreating ? from : to) === 'login';

  const a = [];
  const b = [];
  ys.forEach((y, i) => {
    const r = ease(clamp01((q - 0.5 * lag[i]) / 0.5));
    const width = reach(y) * (retreating ? 1 - r : r);
    a.push(onLeft ? 0 : W - width);
    b.push(onLeft ? width : W);
  });

  const left = ys.map((y, i) => [a[i], y]);
  const right = ys.map((y, i) => [b[i], y]).reverse();
  return `M${left[0][0].toFixed(1)} ${left[0][1]}${smooth(left)}L${right[0][0].toFixed(1)} ${right[0][1].toFixed(1)}${smooth(right)}Z`;
}

export default function LiquidPanel({ mode, onMidpoint, onSettled }) {
  const pathRef = useRef(null);
  const frame = useRef(0);
  const previous = useRef(mode);
  const initialPath = useRef(pathFor(mode, mode, 0)).current;
  const callbacks = useRef({});
  callbacks.current = { onMidpoint, onSettled };

  useEffect(() => {
    if (previous.current === mode) return undefined;
    const from = previous.current;
    previous.current = mode;
    cancelAnimationFrame(frame.current);

    const draw = (p) => pathRef.current && pathRef.current.setAttribute('d', pathFor(from, mode, p));

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(1);
      callbacks.current.onMidpoint?.();
      callbacks.current.onSettled?.();
      return undefined;
    }

    let start = null;
    let passedMiddle = false;
    const tick = (now) => {
      if (start === null) start = now;
      const p = clamp01((now - start) / DURATION);
      draw(p);
      if (!passedMiddle && p >= 0.5) {
        passedMiddle = true;
        callbacks.current.onMidpoint?.();
      }
      if (p < 1) frame.current = requestAnimationFrame(tick);
      else callbacks.current.onSettled?.();
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [mode]);

  return (
    <svg className="access-liquid" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <path ref={pathRef} d={initialPath} />
    </svg>
  );
}
