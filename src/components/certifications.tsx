import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Props = { content: Content };

export function Certifications({ content }: Props) {
  const { certifications } = content;
  const [active, setActive] = useState(0);
  const activeItem = certifications.items[active] ?? certifications.items[0];

  return (
    <section id={certifications.id} aria-labelledby="certTitle" className="border-b border-border py-20 sm:py-24">
      <div className="container-page">
        <header className="reveal grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:gap-10">
          <div>
            <p className="section-label">04 / {certifications.title}</p>
            <h2
              id="certTitle"
              className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl"
            >
              {certifications.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-[0.95rem]">
            {certifications.lead}
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-14">
          <figure className="reveal lg:sticky lg:top-24" aria-hidden="true">
            <Card className="overflow-hidden border-border/80 bg-card shadow-none">
              <CardContent className="p-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                  {certifications.items.map((item, index) => (
                    <img
                      key={item.image}
                      src={getAssetPath(item.image)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={[
                        "absolute inset-0 h-full w-full object-contain bg-white p-2 transition-opacity duration-300",
                        index === active ? "opacity-100" : "opacity-0",
                      ].join(" ")}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              <span className="font-medium text-foreground/85">{activeItem.title}</span>
              <span className="text-muted-foreground">, {activeItem.year}</span>
            </figcaption>
          </figure>

          <ul className="reveal border-t border-border" style={{ ["--reveal-delay" as string]: "80ms" }}>
            {certifications.items.map((item, index) => (
              <li key={`${item.title}-${item.year}-${index}`} className="border-b border-border">
                <a
                  href="https://www.linkedin.com/in/felipemelog/details/certifications/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group grid min-h-[3.75rem] grid-cols-[minmax(0,1fr)_3.5rem_1rem] items-center gap-4 py-3 transition-colors duration-200"
                >
                  <span className="min-w-0">
                    <span
                      className={[
                        "block truncate text-[0.95rem] font-medium transition-colors duration-200",
                        index === active ? "text-primary" : "text-foreground group-hover:text-primary",
                      ].join(" ")}
                    >
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{item.issuer}</span>
                  </span>
                  <span className="text-right font-mono text-xs text-muted-foreground">{item.year}</span>
                  <ArrowUpRight
                    className={[
                      "size-3.5 justify-self-end transition-all duration-200",
                      index === active
                        ? "-translate-y-0.5 translate-x-0.5 text-primary"
                        : "text-muted-foreground/60 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary",
                    ].join(" ")}
                    aria-hidden="true"
                  />
                </a>
                {index === certifications.items.length - 1 ? null : <Separator className="hidden" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
