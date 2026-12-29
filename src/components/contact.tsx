import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import type { Content } from "@/content/pt";
import { Button } from "@/components/ui/button";

type Props = { content: Content };

export function Contact({ content }: Props) {
  const { contact } = content;

  return (
    <section id={contact.id} aria-labelledby="contactTitle" className="scroll-mt-16 pt-16 md:pt-24 mb-16">
      <div className="margens">
        <div className="reveal rounded-3xl border border-border bg-card/50 px-6 py-10 sm:px-10 sm:py-14">
          <p className="section-label">05 / {contact.ctaPrimary}</p>
          <h2
            id="contactTitle"
            className="mt-5 max-w-3xl text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl sm:leading-[1.05]"
          >
            {contact.title}
          </h2>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-7 text-muted-foreground">{contact.note}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild>
              <a href="https://www.linkedin.com/in/felipemelog/" target="_blank" rel="noopener noreferrer">
                <Linkedin aria-hidden="true" data-icon="inline-start" />
                {contact.ctaPrimary}
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://github.com/FelipeMeloGomes" target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" data-icon="inline-start" />
                {contact.ctaGithub}
              </a>
            </Button>
            <Button asChild variant="ghost" className="text-muted-foreground">
              <a href="mailto:felipemelogomes36@gmail.com">
                <Mail aria-hidden="true" data-icon="inline-start" />
                {contact.ctaEmail}
              </a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-border pt-6 text-sm text-muted-foreground">
            {contact.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


