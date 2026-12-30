import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siGithub } from "simple-icons";
import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { useAvatarMotion } from "@/hooks/use-avatar-motion";
import { Button } from "@/components/ui/button";
import { HeroArcs } from "@/components/hero-arcs";
import { TypewriterName } from "@/components/typewriter-name";

type Props = { content: Content; introDone?: boolean; children?: React.ReactNode };

export function Hero({ content, introDone = true, children }: Props) {
  const { hero } = content;
  const scrollTo = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const { x, y, rotate, playing } = useAvatarMotion(sectionRef, stageRef, introDone);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing, videoReady]);

  const handleAnchor = (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    scrollTo(href);
    window.history.pushState(null, "", href);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="heroName"
      className="hero relative flex flex-col overflow-hidden border-b border-border"
    >
      <div className="hero-palco">
        <div className="margens hero-layout relative">
          <div className="hero-content max-w-3xl">
            <p className="hero-enter hero-enter--fade hero-enter--status inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-muted-foreground">
              <span className="hero-status-dot size-1.5 rounded-full bg-primary" aria-hidden="true" />
              {hero.status}
            </p>

            <div className="mt-6">
              <h1
                id="heroName"
                className="max-w-4xl text-[clamp(2.2rem,6.5vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-foreground"
              >
                <TypewriterName text={hero.name} animate={introDone} />
              </h1>
              <p className="hero-enter hero-enter--fade hero-enter--role mt-5 flex items-center font-mono text-sm text-muted-foreground sm:text-[0.94rem]">
                <span className="mr-2 text-primary" aria-hidden="true">/</span>
                {hero.role}
              </p>
            </div>

            <div className="hero-rule-line mt-8 w-full lg:w-[min(100%,32vw,32rem)]" aria-hidden="true" />

            <p className="hero-enter hero-enter--description hero-resumo mt-8 text-base leading-7 text-muted-foreground sm:text-[1.02rem]">
              {hero.descriptionBefore}
              <strong className="font-medium text-foreground">{hero.descriptionStrong}</strong>
              {hero.descriptionAfter}
            </p>

            <div className="hero-enter hero-enter--cta mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="hero-cta hero-cta--primary">
                <a href="#work" onClick={handleAnchor("#work")}>
                  {hero.ctaPrimary}
                  <ArrowDown className="hero-cta-arrow hero-cta-arrow--down size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="ghost" className="hero-cta text-muted-foreground">
                <a href={getAssetPath(hero.cvHref)} target="_blank" rel="noopener noreferrer">
                  {hero.ctaCv}
                  <span className="hero-cta-arrow inline-flex">
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </a>
              </Button>
            </div>

            <div className="hero-enter hero-enter--social mt-8 flex items-center gap-3">
              <a
                href="https://github.com/FelipeMeloGomes"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={hero.githubLabel}
                title={hero.githubLabel}
                className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/70 text-foreground/80 shadow-sm transition-[color,border-color,background-color,transform] duration-200 ease-out hover:border-primary/40 hover:bg-primary/5 hover:text-foreground active:scale-[0.97]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
                  <path d={siGithub.path} />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/felipemelog/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={hero.linkedinLabel}
                title={hero.linkedinLabel}
                className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/70 text-foreground/80 shadow-sm transition-[color,border-color,background-color,transform] duration-200 ease-out hover:border-primary/40 hover:bg-primary/5 hover:text-foreground active:scale-[0.97]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-avatar">
          <div ref={stageRef} className="hero-avatar-stage">
            <motion.div
              className="hero-avatar-parallax"
              style={{ x, y, rotate }}
              data-video-ready={videoReady ? "" : undefined}
            >
              <motion.div
                className="hero-avatar-aura"
                aria-hidden="true"
                animate={playing ? { opacity: [0.42, 0.68, 0.42], scale: [0.98, 1.04, 0.98] } : undefined}
                transition={{ duration: 5.4, ease: "easeInOut", repeat: Infinity }}
              />
              <motion.div
                className="hero-avatar-glint"
                aria-hidden="true"
                animate={playing ? { opacity: [0.12, 0.26, 0.12], rotate: [-3, 3, -3], scale: [0.98, 1.02, 0.98] } : undefined}
                transition={{ duration: 7.6, ease: "easeInOut", repeat: Infinity }}
              />
              <motion.img
                src={getAssetPath("assets/img/FM-avatar.webp")}
                alt={hero.portraitAlt}
                className="hero-avatar-image object-cover sm:max-w-[200px] sm:h-[200px] max-w-[280px] max-h-[280px]"
                fetchPriority="high"
                animate={playing ? { y: [0, -2.5, 0], scale: [1, 1.002, 1] } : undefined}
                transition={{ duration: 5.4, ease: "easeInOut", repeat: Infinity }}
              />
              <video
                ref={videoRef}
                src={getAssetPath("assets/img/FM-hero-loop.webm")}
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                tabIndex={-1}
                onCanPlay={() => setVideoReady(true)}
                onError={() => setVideoReady(false)}
                className="hero-avatar-video"
                data-ready={videoReady ? "" : undefined}
              />
              <HeroArcs />
            </motion.div>
          </div>
        </div>
      </div>

      <p className="hero-enter hero-enter--fade hero-scroll-cue absolute left-1/2 z-[1] flex -translate-x-1/2 items-center justify-center gap-2 font-mono text-xs text-muted-foreground">
        {hero.scroll}
        <ArrowDown className="hero-scroll-arrow size-3.5 text-primary" aria-hidden="true" />
      </p>

      {children}
    </section>
  );
}
