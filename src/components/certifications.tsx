import { useCallback, useEffect, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Props = { content: Content };

const LINKEDIN_CERTIFICATIONS = "https://www.linkedin.com/in/felipemelog/details/certifications/";

export function Certifications({ content }: Props) {
  const { certifications } = content;
  const [selected, setSelected] = useState<number | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const activeItem = selected === null ? null : certifications.items[selected] ?? null;
  const dragX = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const count = certifications.items.length;

  useEffect(() => {
    if (selected === null || count === 0) return;
    for (const offset of [-1, 1]) {
      const image = new Image();
      image.src = getAssetPath(certifications.items[(selected + offset + count) % count].image);
    }
  }, [selected, count, certifications.items]);

  const go = useCallback(
    (delta: number) => {
      setSelected((current) =>
        current === null || count === 0 ? current : (current + delta + count) % count,
      );
    },
    [count],
  );

  const settleDrag = useCallback(() => {
    animate(dragX, 0, reduceMotion ? { duration: 0 } : { type: "spring", duration: 0.35, bounce: 0.12 });
  }, [dragX, reduceMotion]);

  return (
    <section id={certifications.id} aria-labelledby="certTitle" className="scroll-mt-16 border-b border-border py-16 md:py-24">
      <div className="margens">
        <header className="reveal grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:gap-10">
          <div>
            <p className="section-label">04 / {certifications.title}</p>
            <h2
              id="certTitle"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
            >
              {certifications.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-[0.95rem]">
            {certifications.lead}
          </p>
        </header>

        <div className="reveal mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: false,
            }}
            setApi={setApi}
            className="w-full"
            aria-label={certifications.title}
          >
            <CarouselContent className="-ml-4">
              {certifications.items.map((item, index) => (
                <CarouselItem
                  key={`${item.title}-${item.year}-${index}`}
                  className="pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                >
                  <article className="h-full">
                    <Card className="cert-card group flex h-full flex-col overflow-hidden border-border/70 bg-card/60 shadow-none">
                      <CardContent className="p-3 pb-0">
                        <button
                          type="button"
                          onClick={() => setSelected(index)}
                          aria-label={item.title}
                          className="peer relative block w-full overflow-hidden rounded-lg border border-border/70 bg-white transition-[border-color,scale] duration-[200ms,160ms] ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <img
                            src={getAssetPath(item.image)}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/3] w-full object-contain p-3 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          />
                          <span className="absolute bottom-2 right-2 grid size-7 place-items-center rounded-md border border-border bg-background/90 text-muted-foreground opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 peer-focus-visible:opacity-100">
                            <Maximize2 className="size-3.5" aria-hidden="true" />
                          </span>
                        </button>
                      </CardContent>

                      <CardHeader className="gap-2 p-4 pb-4">
                        <div className="flex items-center justify-between gap-2">
                          <Badge
                            variant="secondary"
                            className="min-w-0 rounded-md px-2 py-0.5 font-normal text-muted-foreground"
                          >
                            <span className="truncate">{item.issuer}</span>
                          </Badge>
                          <span className="shrink-0 font-mono text-xs text-muted-foreground">{item.year}</span>
                        </div>
                        <CardTitle className="text-[0.95rem] font-semibold leading-snug tracking-[-0.01em] text-foreground">
                          <button
                            type="button"
                            onClick={() => setSelected(index)}
                            className="text-left transition-colors duration-200 hover:text-primary"
                          >
                            {item.title}
                          </button>
                        </CardTitle>
                      </CardHeader>
                    </Card>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-6 flex items-center justify-end gap-2">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
        </div>
      </div>

      <Dialog
        open={activeItem !== null}
        onOpenChange={(open) => {
          if (!open) {
            if (selected !== null) api?.scrollTo(selected);
            setSelected(null);
          }
        }}
      >
        <DialogContent
          className="sm:max-w-2xl"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              go(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              go(1);
            }
          }}
        >
          {activeItem && selected !== null ? (
            <>
              <DialogHeader className="pr-8">
                <div className="flex items-baseline justify-between gap-3">
                  <DialogTitle>{activeItem.title}</DialogTitle>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground" aria-live="polite">
                    {selected + 1} / {count}
                  </span>
                </div>
                <DialogDescription>
                  {activeItem.issuer} · {activeItem.year}
                </DialogDescription>
              </DialogHeader>

              <motion.div
                className="cert-viewer overflow-hidden rounded-lg border border-border/70 bg-white"
                style={{ x: dragX }}
                drag="x"
                dragElastic={1}
                dragMomentum={false}
                onDragEnd={(_, info) => {
                  const delta =
                    info.offset.x < -60 || info.velocity.x < -500
                      ? 1
                      : info.offset.x > 60 || info.velocity.x > 500
                        ? -1
                        : 0;
                  if (delta !== 0) go(delta);
                  settleDrag();
                }}
              >
                <img
                  src={getAssetPath(activeItem.image)}
                  alt={activeItem.title}
                  draggable={false}
                  className="aspect-[4/3] w-full object-contain p-4 sm:p-6"
                />
              </motion.div>

              <DialogFooter className="items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => go(-1)}
                    aria-label={certifications.prevLabel}
                  >
                    <ChevronLeft aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => go(1)}
                    aria-label={certifications.nextLabel}
                  >
                    <ChevronRight aria-hidden="true" />
                  </Button>
                </div>
                <Button asChild size="sm">
                  <a href={LINKEDIN_CERTIFICATIONS} target="_blank" rel="noopener noreferrer">
                    <span className="max-w-[16rem] truncate">{activeItem.title}</span>
                    <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                  </a>
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
