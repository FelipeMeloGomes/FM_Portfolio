import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { Button } from "@/components/ui/button";
import { HeroBackground } from "@/components/hero-background";
import { TypewriterName } from "@/components/typewriter-name";

type Props = { content: Content };

export function Hero({ content }: Props) {
  const { hero } = content;
  const scrollTo = useSmoothScroll();

  const handleAnchor = (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    scrollTo(href);
    window.history.pushState(null, "", href);
  };

  return (
    <section id="home" aria-labelledby="heroName" className="relative overflow-hidden border-b border-border">
      <HeroBackground />
      <div className="container-page relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="hero-stagger max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              {hero.status}
            </p>

            <div className="mt-6">
              <h1
                id="heroName"
                className="max-w-4xl text-[clamp(2.2rem,8vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-foreground"
              >
                <TypewriterName text={hero.name} />
              </h1>
              <p className="mt-5 font-mono text-sm text-muted-foreground sm:text-[0.94rem]">
                <span className="mr-2 text-primary" aria-hidden="true">/</span>
                {hero.role}
              </p>
            </div>

            <div className="hero-rule-line mt-8 h-px w-full bg-border" aria-hidden="true" />

            <p className="mt-8 max-w-xl text-base leading-7 text-muted-foreground sm:text-[1.02rem]">
              {hero.descriptionBefore}
              <strong className="font-medium text-foreground">{hero.descriptionStrong}</strong>
              {hero.descriptionAfter}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href="#work" onClick={handleAnchor("#work")}>{hero.ctaPrimary}</a>
              </Button>
              <Button asChild variant="outline">
                <a href="#contact" onClick={handleAnchor("#contact")}>{hero.ctaSecondary}</a>
              </Button>
              <Button asChild variant="ghost" className="text-muted-foreground">
                <a href={getAssetPath(hero.cvHref)} target="_blank" rel="noopener noreferrer">
                  {hero.ctaCv}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-5 text-sm text-muted-foreground">
              <a
                href="https://github.com/FelipeMeloGomes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-foreground"
              >
                {hero.githubLabel}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/felipemelog/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-foreground"
              >
                {hero.linkedinLabel}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-portrait mx-auto w-full max-w-[280px] lg:mx-0 lg:justify-self-end">
            <figure className="relative">
              <div
                className="absolute -right-3 -top-3 h-full w-full rounded-2xl border border-primary/25 bg-accent"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-sm">
                <div className="overflow-hidden rounded-xl bg-muted">
                  <img
                    src={getAssetPath("assets/img/perfil.webp")}
                    alt={hero.portraitAlt}
                    width={400}
                    height={400}
                    className="aspect-[4/4.8] w-full object-cover grayscale-[18%] transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>
            </figure>
            <p className="mt-5 hidden items-center gap-2 font-mono text-xs text-muted-foreground lg:inline-flex">
              {content.hero.scroll}
              <ArrowDown className="size-3.5 text-primary" aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
