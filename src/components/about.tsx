import type { Content } from "@/content/pt";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Props = { content: Content };

export function About({ content }: Props) {
  const { about } = content;

  return (
    <section id={about.id} aria-labelledby="aboutTitle" className="border-b border-border py-20 sm:py-24">
      <div className="container-page">
        <header className="reveal grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:gap-10">
          <div>
            <p className="section-label">02 / {about.title}</p>
            <h2
              id="aboutTitle"
              className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl"
            >
              {about.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-[0.95rem]">{about.lead}</p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <p className="reveal max-w-xl text-2xl font-medium leading-snug tracking-[-0.03em] text-foreground sm:text-[2rem] sm:leading-[1.2]">
            {about.statement}
          </p>

          <div className="reveal flex flex-col gap-5" style={{ ["--reveal-delay" as string]: "80ms" }}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-xl text-[0.95rem] leading-7 text-muted-foreground">
                {paragraph}
              </p>
            ))}

            <dl className="mt-2 border-t border-border">
              {about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-border py-3 text-sm sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                >
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="text-foreground/90">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div id="stack" className="mt-16 scroll-mt-24">
          <div className="reveal flex items-center gap-4">
            <p className="section-label">{about.stackTitle}</p>
            <Separator className="flex-1" />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.stackGroups.map((group, index) => (
              <div
                key={group.title}
                className="reveal"
                style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}
              >
                <Card className="h-full border-border/70 bg-card/60 shadow-none transition-colors duration-200 hover:bg-card">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-base font-semibold tracking-tight">{group.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item}>
                          <Badge variant="outline" className="rounded-md px-2.5 py-1 font-normal text-muted-foreground">
                            {item}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
