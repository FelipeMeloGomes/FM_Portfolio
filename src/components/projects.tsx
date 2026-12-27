import { ArrowUpRight } from "lucide-react";
import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Props = { content: Content };

export function Projects({ content }: Props) {
  const { work } = content;

  return (
    <section id={work.id} aria-labelledby="workTitle" className="border-b border-border py-20 sm:py-24">
      <div className="container-page">
        <header className="reveal grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:gap-10">
          <div>
            <p className="section-label">01 / {work.title}</p>
            <h2
              id="workTitle"
              className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl"
            >
              {work.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-[0.95rem]">{work.lead}</p>
        </header>

        <div className="mt-12 flex flex-col">
          {work.projects.map((project, index) => (
            <article key={project.name} className="reveal" style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}>
              {index > 0 ? <Separator className="mb-0" /> : null}
              <div className="grid gap-6 py-8 md:grid-cols-[minmax(0,1fr)_280px] md:items-center md:gap-10 md:py-10">
                <div className="max-w-xl">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={work.openLabel(project.name)}
                    className="group inline-flex flex-col gap-3"
                  >
                    <h3 className="inline-flex items-center gap-2 text-2xl font-semibold tracking-[-0.03em] text-foreground transition-colors duration-200 group-hover:text-primary sm:text-[1.7rem]">
                      {project.name}
                      <ArrowUpRight
                        className="size-4 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="text-[0.95rem] leading-7 text-muted-foreground">{project.description}</p>
                  </a>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Badge variant="secondary" className="font-normal text-muted-foreground">
                      {project.stack}
                    </Badge>
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-foreground"
                    >
                      {project.codeLabel}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={work.openLabel(project.name)}
                  className="group block"
                >
                  <Card className="overflow-hidden border-border/80 bg-muted/30 shadow-none transition-all duration-300 group-hover:border-border group-hover:shadow-sm">
                    <CardContent className="p-2">
                      <div className="overflow-hidden rounded-lg bg-muted">
                        <img
                          src={getAssetPath(project.image)}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
