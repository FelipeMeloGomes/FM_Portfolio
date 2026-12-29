import { useEffect, useRef, useState } from "react";
import { useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

type Ref = React.RefObject<HTMLElement | null>;

/**
 * Motion-driven pointer parallax and play state for the hero avatar,
 * matching the reference hero's spring tracking and visibility pausing.
 */
export function useAvatarMotion(sectionRef: Ref, stageRef: Ref, introDone: boolean) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 180, damping: 18, mass: 0.55 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 18, mass: 0.55 });
  const x = useTransform(springX, [-1, 1], [-10, 10]);
  const y = useTransform(springY, [-1, 1], [-6, 6]);
  const rotate = useTransform(springX, [-1, 1], [-1.4, 1.4]);
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    let visible = true;
    let anchorX = window.innerWidth * 0.6;
    let anchorY = window.innerHeight * 0.5;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      anchorX = rect.left + rect.width * 0.6;
      anchorY = rect.top + rect.height * 0.5;
    };

    const sync = () => {
      const active = introDone && visible && !document.hidden && !reduceMotion;
      section.toggleAttribute("data-paused", !active);
      playingRef.current = active;
      setPlaying(active);
      if (!active) {
        pointerX.set(0);
        pointerY.set(0);
      } else {
        measure();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!playingRef.current || event.pointerType === "touch" ||
          (event.target as Element | null)?.closest("[inert]")) return;
      pointerX.set(Math.max(-1, Math.min(1, Math.tanh((event.clientX - anchorX) / (window.innerWidth * 0.36)))));
      pointerY.set(Math.max(-1, Math.min(1, Math.tanh((event.clientY - anchorY) / (window.innerHeight * 0.5)))));
    };

    const onLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    measure();
    observer.observe(section);
    sync();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", measure, { passive: true });
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", sync);
      section.removeAttribute("data-paused");
    };
  }, [introDone, reduceMotion, sectionRef, stageRef, pointerX, pointerY]);

  return { x, y, rotate, playing };
}
