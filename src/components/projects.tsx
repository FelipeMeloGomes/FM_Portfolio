import { ArrowUpRight } from "lucide-react";
import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = { content: Content };

function splitStack(stack: string): string[] {
  return stack
    .split(/,\s*|\s+e\s+|\s+and\s+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function Projects({ content }: Props) {
  const { work } = content;

  return (
    <section id={work.id} aria-labelledby="workTitle" className="scroll-mt-16 border-b border-border py-16 md:py-24">
      <div className="margens">
        <header className="reveal grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:gap-10">
          <div>
            <p className="section-label">01 / {work.title}</p>
            <h2
              id="workTitle"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
            >
              {work.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-[0.95rem]">{work.lead}</p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {work.projects.map((project, index) => (
            <article
              key={project.name}
              className="reveal h-full"
              style={{ ["--reveal-delay" as string]: `${Math.min(index, 2) * 40}ms` }}
            >
              <Card className="project-card group flex h-full flex-col overflow-hidden border-border/80 bg-card shadow-none">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={work.openLabel(project.name)}
                  className="block border-b border-border/70 bg-muted/30"
                >
                  <div className="overflow-hidden p-2">
                    <div className="overflow-hidden rounded-lg bg-muted">
                      <img
                        src={getAssetPath(project.image)}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </a>

                <CardHeader className="gap-3 p-5 pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <CardTitle className="text-xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.35rem]">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={work.openLabel(project.name)}
                        className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-primary"
                      >
                        <span>{project.name}</span>
                        <ArrowUpRight
                          className="size-4 text-muted-foreground transition-[transform,translate,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </a>
                    </CardTitle>
                  </div>
                  <CardDescription className="text-[0.95rem] leading-7 text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1 p-5 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {splitStack(project.stack).map((item) => (
                      <Badge
                        key={item}
                        variant="secondary"
                        className="rounded-md px-2.5 py-1 font-normal text-muted-foreground"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="gap-3 p-5 pt-0">
                  <Button asChild variant="outline" size="sm" className="rounded-full">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={work.openLabel(project.name)}
                    >
                      {work.openLabel(project.name)}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                  <Button asChild variant="ghost" size="sm" className="rounded-full text-muted-foreground">
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={work.codeAriaLabel(project.name)}
                    >
                      {project.codeLabel}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
