import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  onReveal: () => void;
  onDone: () => void;
};

const SESSION_KEY = "fm-intro-seen";
const HOLD_MS = 1100;
const EXIT_MS = 420;
const HANDOFF_MS = 140;

export function Intro({ onReveal, onDone }: Props) {
  const [exiting, setExiting] = useState(false);
  const done = useRef(false);
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    setExiting(true);

    const reveal = window.setTimeout(onReveal, HANDOFF_MS);
    const cleanup = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Storage may be unavailable; the intro still finishes normally.
      }
      onDone();
    }, EXIT_MS);
    timers.current = [reveal, cleanup];
  }, [onDone, onReveal]);

  useEffect(() => {
    const hold = window.setTimeout(finish, HOLD_MS);
    timers.current.push(hold);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") finish();
    };
    const onPointerDown = () => finish();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown, { once: true });
    return () => {
      window.clearTimeout(hold);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      timers.current.forEach(window.clearTimeout);
    };
  }, [finish]);

  return (
    <div className="intro-overlay" data-exiting={exiting} aria-hidden="true">
      <div className="intro-center">
        <div className="intro-mark">
          <span className="intro-letter">F</span>
          <span className="intro-letter">M</span>
          <span className="intro-letter">G</span>
          <span className="intro-cursor" />
        </div>
        <div className="intro-rule" />
      </div>
    </div>
  );
}
