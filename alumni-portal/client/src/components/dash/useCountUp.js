import { useEffect, useState } from 'react';

// Counts a number up from 0 when it first shows (and again if the value changes).
// Anything that isn't a number is returned untouched.
export default function useCountUp(target, duration = 900) {
  const end = Number(target);
  const isNumber = target !== null && target !== '' && Number.isFinite(end);
  const [value, setValue] = useState(isNumber ? 0 : target);

  useEffect(() => {
    if (!isNumber) { setValue(target); return undefined; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(end); return undefined; }

    let frame;
    let start;
    const step = (now) => {
      if (start === undefined) start = now;
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(end * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [end, isNumber, target, duration]);

  return value;
}
