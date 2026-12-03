"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { projects } from "@/data/projects";

export function Projects() {
  const t = useTranslations("projects");
  const locale = useLocale() as "pt" | "en";

  return (
    <section
      id="projects"
      className="section section--line"
      aria-labelledby="projectsTitle"
    >
      <div className="wrap">
        <header className="section__head">
          <h2 className="section__title" id="projectsTitle">
            {t("title")}
          </h2>
          <p className="section__lead">{t("subtitle")}</p>
        </header>

        <div className="work">
          {projects.map((project) => (
            <a
              key={project.id}
              data-testid="project-card"
              className="work__row"
              href={project.liveUrl ?? project.repoUrl ?? "#projects"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="work__main">
                <h3>
                  {project.title} <ArrowUpRight aria-hidden="true" />
                </h3>
                <p>{project.description[locale]}</p>
                <p className="work__stack">
                  {project.stack.slice(0, 3).join(", ")}
                </p>
              </div>
              <figure className="work__media">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 760px) 100vw, 300px"
                  className="object-cover"
                />
              </figure>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
