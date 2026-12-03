"use client";

import { useLocale, useTranslations } from "next-intl";
import { timeline } from "@/src/data/timeline";
import { timelineEn } from "@/src/data/timeline.en";

export function Career() {
  const locale = useLocale();
  const t = useTranslations("career");
  const items = locale === "en" ? timelineEn : timeline;

  return (
    <section
      id="carreira"
      className="section section--line"
      aria-labelledby="careerTitle"
    >
      <div className="wrap">
        <header className="section__head">
          <h2 className="section__title" id="careerTitle">
            {t("title")}
          </h2>
          <p className="section__lead">{t("subtitle")}</p>
        </header>

        <ol className="career">
          {items.map((item) => (
            <li className="career__item" key={item.id}>
              <span className="career__year">{item.year}</span>
              <div className="career__body">
                <h3 className="career__role">{item.title}</h3>
                {item.company ? (
                  <p className="career__org">{item.company}</p>
                ) : null}
                <p className="career__desc">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
