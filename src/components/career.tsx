import type { Content } from "@/content/pt";
import { Separator } from "@/components/ui/separator";

type Props = { content: Content };

export function Career({ content }: Props) {
  const { career } = content;

  return (
    <section id={career.id} aria-labelledby="careerTitle" className="border-b border-border py-20 sm:py-24">
      <div className="container-page">
        <header className="reveal grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:gap-10">
          <div>
            <p className="section-label">03 / {career.title}</p>
            <h2
              id="careerTitle"
              className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl"
            >
              {career.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-[0.95rem]">{career.lead}</p>
        </header>

        <ol className="mt-12 sm:border-t sm:border-border">
          {career.items.map((item, index) => (
            <li
              key={`${item.year}-${item.role}-${item.org}`}
              className="reveal relative grid gap-2 pb-8 last:pb-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-0 sm:border-b sm:border-border sm:pb-0 sm:last:border-b-0"
              style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}
            >
              <Separator orientation="vertical" className="absolute left-0 top-0 h-full sm:hidden" />

              <div className="relative pl-6 sm:py-8 sm:pl-0 sm:pr-8">
                <p className="pt-0.5 font-mono text-xs tracking-[0.01em] text-muted-foreground">{item.year}</p>
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.5px] top-[0.35rem] z-10 size-[5px] rounded-[1px] bg-primary sm:hidden"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-[2.5px] top-[2.15rem] z-10 hidden size-[5px] rounded-[1px] bg-primary sm:block"
                />
                <Separator orientation="vertical" className="absolute right-0 top-0 hidden h-full sm:block" />
              </div>

              <div className="max-w-3xl pl-6 sm:py-8 sm:pl-10">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-[1.2rem]">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm text-foreground/75">{item.org}</p>
                <p className="mt-3 text-[0.94rem] leading-7 text-muted-foreground">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
