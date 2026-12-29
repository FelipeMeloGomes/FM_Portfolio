import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

export function BackToHomeButton() {
  const scrollTo = useSmoothScroll();

  const handleClick = () => {
    scrollTo("#home");
    window.history.pushState(null, "", "#home");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-4 right-4 size-12 sm-size-14 bg-primary/90 text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:bg-primary transition-colors duration-200 z-50 cursor-pointer"
      aria-label="Voltar ao início"
    >
      <ArrowUp className="size-4 animate-bounce" aria-hidden="true" />
    </button>
  );
}