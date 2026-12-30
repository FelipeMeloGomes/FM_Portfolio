import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

type Props = { label: string };

export function BackToHomeButton({ label }: Props) {
  const scrollTo = useSmoothScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const hero = document.getElementById("home");
      const next = hero
        ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.85
        : window.scrollY > 200;
      setVisible((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const handleClick = () => {
    scrollTo("#home", { offset: 0 });
    window.history.pushState(null, "", window.location.pathname + window.location.search);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="back-to-top"
      data-visible={visible}
      inert={!visible}
      tabIndex={visible ? 0 : -1}
      aria-label={label}
    >
      <ArrowUp className="back-to-top-arrow size-4" aria-hidden="true" />
    </button>
  );
}
