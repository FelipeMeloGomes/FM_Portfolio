import { animate, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

type ScrollToOptions = {
  offset?: number;
};

// Mirrors --ease-out in src/index.css so JS scrolling and CSS transitions share one curve.
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

// window.scrollY is shared across components: keep only one programmatic scroll active.
let stopActiveScroll: (() => void) | null = null;

export function useSmoothScroll() {
  const reduceMotion = useReducedMotion();
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cancelRef.current?.();
      cancelRef.current = null;
    };
  }, []);

  return useCallback(
    (target: string | HTMLElement, options: ScrollToOptions = {}) => {
      stopActiveScroll?.();

      let rafId = 0;
      let finished = false;
      let controls: ReturnType<typeof animate> | null = null;

      function cleanup() {
        window.removeEventListener("wheel", cancel);
        window.removeEventListener("touchstart", cancel);
        window.removeEventListener("keydown", onKeyDown);
        if (stopActiveScroll === cancel) stopActiveScroll = null;
        if (cancelRef.current === cancel) cancelRef.current = null;
      }

      function cancel() {
        if (finished) return;
        finished = true;
        window.cancelAnimationFrame(rafId);
        controls?.stop();
        cleanup();
      }

      function onKeyDown(event: KeyboardEvent) {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        if (SCROLL_KEYS.has(event.key)) cancel();
      }

      function run() {
        rafId = 0;
        if (finished) return;

        const element =
          typeof target === "string"
            ? (document.querySelector(target) as HTMLElement | null)
            : target;

        if (!element) {
          finished = true;
          cleanup();
          return;
        }

        const headerHeight =
          document.querySelector<HTMLElement>(".site-header-nav")?.getBoundingClientRect().height ?? 68;
        const offset = options.offset ?? headerHeight + 16;
        const top = element.getBoundingClientRect().top + window.scrollY - offset;
        const maxTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const clampedTop = Math.min(Math.max(0, top), maxTop);

        if (reduceMotion) {
          finished = true;
          window.scrollTo({ top: clampedTop, behavior: "instant" });
          cleanup();
          return;
        }

        const start = window.scrollY;
        const distance = Math.abs(clampedTop - start);
        if (distance < 1) {
          finished = true;
          cleanup();
          return;
        }

        const duration = Math.min(0.7, Math.max(0.55, distance * 0.0002));

        controls = animate(start, clampedTop, {
          duration,
          ease: EASE_OUT,
          onUpdate: (value) => {
            // "instant" overrides CSS `scroll-behavior: smooth` on each frame.
            window.scrollTo({ top: value, behavior: "instant" });
          },
          onComplete: () => {
            if (finished) return;
            finished = true;
            cleanup();
          },
        });

        window.addEventListener("wheel", cancel, { passive: true });
        window.addEventListener("touchstart", cancel, { passive: true });
        window.addEventListener("keydown", onKeyDown);
      }

      rafId = window.requestAnimationFrame(run);
      stopActiveScroll = cancel;
      cancelRef.current = cancel;
    },
    [reduceMotion],
  );
}
