import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { Card, CardContent } from "@/components/ui/card";

type Props = { content: Content };

export function About({ content }: Props) {
  const { about } = content;

  return (
    <section id={about.id} aria-labelledby="aboutTitle" className="scroll-mt-16 border-b border-border py-16 md:py-24">
      <div className="margens">
        <header className="reveal grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:gap-10">
          <div>
            <p className="section-label">02 / {about.title}</p>
            <h2
              id="aboutTitle"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
            >
              {about.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-[0.95rem]">{about.lead}</p>
        </header>

        <div className="mt-12 grid gap-8 md:grid-cols-12 lg:gap-12">
          <figure className="reveal relative mx-auto w-full max-w-[460px] overflow-hidden rounded-[28px] bg-[#020617] md:mx-0 md:col-span-5">
            <img
              src={getAssetPath("assets/img/FM-avatar.webp")}
              alt={about.portraitAlt}
              width={900}
              height={900}
              loading="lazy"
              decoding="async"
              className="about-portrait-image aspect-[4/5] w-full object-cover"
            />
            <span className="about-portrait-overlay" aria-hidden="true" />
          </figure>

          <div className="flex flex-col gap-6 md:col-span-7">
            <Card className="reveal border-border/70 bg-card/60 shadow-none">
              <CardContent className="p-6 sm:p-8">
                <p className="max-w-xl text-2xl font-medium leading-snug tracking-[-0.025em] text-foreground sm:text-[2rem] sm:leading-[1.2]">
                  {about.statement}
                </p>

                <div className="mt-8 space-y-5">
                  {about.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="max-w-xl text-[0.95rem] leading-7 text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card
              className="reveal border-border/70 bg-card/60 shadow-none"
              style={{ ["--reveal-delay" as string]: "80ms" }}
            >
              <CardContent className="p-6 pt-2 sm:p-8 sm:pt-2">
                <dl className="divide-y divide-border rounded-lg border border-border/70 bg-background/50">
                  {about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 px-4 py-3.5 text-sm sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:px-5"
                    >
                      <dt className="text-muted-foreground">{fact.label}</dt>
                      <dd className="text-foreground/90">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
