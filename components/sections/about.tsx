"use client";

import { useTranslations } from "next-intl";
import { skillGroups } from "@/src/data/skills";

export function About() {
  const t = useTranslations("about");
  const tSkills = useTranslations("skills");

  return (
    <section
      id="about"
      className="section section--line"
      aria-labelledby="aboutTitle"
    >
      <div className="wrap">
        <header className="section__head">
          <h2 className="section__title" id="aboutTitle">
            {t("title")}
          </h2>
          <p className="section__lead">{t("lead")}</p>
        </header>

        <div className="about__grid">
          <p className="about__statement">{t("statement")}</p>

          <div className="about__copy">
            <p>{t("paragraph1")}</p>
            <p>{t("paragraph2")}</p>

            <dl className="about__facts">
              <div className="about__fact">
                <dt>{t("facts.education.label")}</dt>
                <dd>{t("facts.education.value")}</dd>
              </div>
              <div className="about__fact">
                <dt>{t("facts.reading.label")}</dt>
                <dd>{t("facts.reading.value")}</dd>
              </div>
              <div className="about__fact">
                <dt>{t("facts.focus.label")}</dt>
                <dd>{t("facts.focus.value")}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="stack" id="skills" aria-label={t("stackLabel")}>
          {(["frontend", "backend", "tools"] as const).map((group) => (
            <div className="stack__col" key={group}>
              <h3>{tSkills(group)}</h3>
              <ul>
                {skillGroups[group].map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
