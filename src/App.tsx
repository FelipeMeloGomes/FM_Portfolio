import { useEffect } from "react";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import { getLocale } from "@/lib/site";
import { useReveal } from "@/hooks/use-reveal";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { About } from "@/components/about";
import { Career } from "@/components/career";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";

export function App() {
  const locale = getLocale();
  const content = locale === "en" ? en : pt;
  const scrollTo = useSmoothScroll();
  useReveal();

  useEffect(() => {
    document.documentElement.lang = content.htmlLang;
    document.title = content.meta.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", content.meta.description);
  }, [content]);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const id = window.setTimeout(() => scrollTo(hash), 60);
    return () => window.clearTimeout(id);
  }, [scrollTo]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          scrollTo("#main");
          window.history.pushState(null, "", "#main");
        }}
      >
        {content.nav.skip}
      </a>
      <SiteHeader content={content} />
      <main id="main">
        <Hero content={content} />
        <Projects content={content} />
        <About content={content} />
        <Career content={content} />
        <Certifications content={content} />
        <Contact content={content} />
      </main>
      <SiteFooter content={content} />
    </div>
  );
}
