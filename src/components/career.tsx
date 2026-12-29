import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Content } from "@/content/pt";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Props = { content: Content };

export function Career({ content }: Props) {
  const { career } = content;
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.6"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id={career.id} aria-labelledby="careerTitle" className="scroll-mt-16 border-b border-border py-16 md:py-24">
      <div className="margens">
        <header className="reveal grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:gap-10">
          <div>
            <p className="section-label">03 / {career.title}</p>
            <h2
              id="careerTitle"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
            >
              {career.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-[0.95rem]">{career.lead}</p>
        </header>

        <div ref={timelineRef} className="relative mt-12">
          <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-[4px] top-3 w-px">
            <Separator orientation="vertical" className="h-full" />
            {reduceMotion ? null : (
              <motion.div className="career-rail-fill absolute inset-0" style={{ scaleY: railScale }} />
            )}
          </div>

          <ol className="flex flex-col gap-6">
            {career.items.map((item, index) => (
              <li
                key={`${item.year}-${item.role}-${item.org}`}
                className="career-item reveal career-reveal relative pl-8"
                style={{ ["--reveal-delay" as string]: `${Math.min(index, 2) * 40}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="career-node absolute left-0 top-6 size-[9px] rounded-[2px] border border-primary bg-background"
                />
                <Card className="career-card">
                  <CardHeader className="gap-3 p-5 pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="flex flex-col gap-1.5">
                      <CardTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-[1.2rem]">
                        {item.role}
                      </CardTitle>
                      <CardDescription className="text-sm text-foreground/75">{item.org}</CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className="w-fit shrink-0 font-mono text-xs font-normal text-muted-foreground"
                    >
                      {item.year}
                    </Badge>
                  </CardHeader>
                  <CardContent className="p-5 pt-4">
                    <p className="text-[0.94rem] leading-7 text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
