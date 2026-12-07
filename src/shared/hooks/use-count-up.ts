import { useEffect, useState } from "react";

type CountUpOptions = {
  duration?: number;
  delay?: number;
  enabled?: boolean;
};

export function useCountUp(
  target: number,
  { duration = 1000, delay = 0, enabled = true }: CountUpOptions = {},
): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let frameId = 0;
    let startTime: number | undefined;

    function step(now: number) {
      startTime ??= now + delay;
      const elapsed = now - startTime;

      if (elapsed >= 0) {
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        setValue(target * eased);

        if (progress === 1) {
          return;
        }
      }

      frameId = requestAnimationFrame(step);
    }

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration, delay, enabled]);

  return enabled ? value : target;
}
