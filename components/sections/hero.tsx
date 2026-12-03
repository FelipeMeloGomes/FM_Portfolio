"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section id="home" className="hero hero--intro" aria-labelledby="heroName">
      <div className="hero__grid" aria-hidden="true" />
      <div className="wrap hero__inner">
        <p className="hero__status">{t("status")}</p>

        <div className="name-stage">
          <h1 className="hero__name" id="heroName">
            {t("name")}
          </h1>
          <span className="name-stage__sweep" aria-hidden="true" />
        </div>

        <div className="hero__role-row">
          <p className="hero__role">
            <span className="hero__role-text">
              <span className="slash" aria-hidden="true">
                /
              </span>
              {t("role")}
            </span>
            <span className="hero__caret" aria-hidden="true" />
          </p>
          <p className="hero__scroll">
            {t("scroll")} <span aria-hidden="true">↓</span>
          </p>
        </div>

        <div className="hero__rule" aria-hidden="true">
          <i />
        </div>

        <div className="hero__lower">
          <div className="hero__copy">
            <p className="hero__desc">{t("description")}</p>

            <div className="hero__actions">
              <Link href="#projects" className="btn btn--primary">
                {t("viewProjects")}
              </Link>
              <Link href="#contact" className="btn btn--ghost">
                {t("contactMe")}
              </Link>
              <a
                href="/assets/curriculo/FelipeMeloGomesDesenvolvedorFullStack.pdf"
                className="btn btn--text"
                download
              >
                {t("downloadCV")}
              </a>
            </div>

            <div className="hero__socials">
              <a
                href="https://github.com/FelipeMelogomes"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/felipemelog/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="portrait">
            <div className="portrait__offset" aria-hidden="true" />
            <div className="portrait__frame">
              <div className="portrait__clip">
                <Image
                  src="/assets/img/perfil.jpg"
                  alt="Retrato de Felipe Melo Gomes"
                  fill
                  priority
                  sizes="(max-width: 760px) 220px, 280px"
                  className="object-cover"
                />
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
