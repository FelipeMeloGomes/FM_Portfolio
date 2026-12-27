import { animate, useReducedMotion } from "motion/react";
import { useCallback } from "react";

type ScrollToOptions = {
  offset?: number;
};

export function useSmoothScroll() {
  const reduceMotion = useReducedMotion();

  return useCallback(
    (target: string | HTMLElement, options: ScrollToOptions = {}) => {
      const element =
        typeof target === "string"
          ? (document.querySelector(target) as HTMLElement | null)
          : target;

      if (!element) return;

      const offset = options.offset ?? 88;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      const maxTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const clampedTop = Math.min(Math.max(0, top), maxTop);

      if (reduceMotion) {
        window.scrollTo(0, clampedTop);
        return;
      }

      const start = window.scrollY;
      const distance = Math.abs(clampedTop - start);
      if (distance < 1) return;

      const duration = Math.min(0.9, Math.max(0.45, distance * 0.00035));

      animate(start, clampedTop, {
        duration,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (value) => window.scrollTo(0, value),
      });
    },
    [reduceMotion],
  );
}
