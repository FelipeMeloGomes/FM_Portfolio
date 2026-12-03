"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { type Certification, certifications } from "@/data/certifications";

const LINKEDIN_CERTIFICATIONS_URL =
  "https://www.linkedin.com/in/felipemelog/details/certifications/";

function sortByRecency(list: Certification[], locale: "pt" | "en") {
  return [...list].sort(
    (a, b) =>
      Number(b.date) - Number(a.date) ||
      a.title[locale].localeCompare(b.title[locale])
  );
}

export function Certifications() {
  const t = useTranslations("certifications");
  const locale = useLocale() as "pt" | "en";
  const [active, setActive] = useState(0);
  const sorted = sortByRecency(certifications, locale);

  return (
    <section
      id="certifications"
      className="section section--line"
      aria-labelledby="certTitle"
    >
      <div className="wrap">
        <header className="section__head">
          <h2 className="section__title" id="certTitle">
            {t("title")}
          </h2>
          <p className="section__lead">{t("subtitle")}</p>
        </header>

        <div className="certs">
          <figure className="cert-preview" aria-hidden="true">
            <div className="cert-plate">
              <div className="cert-plate__imgs">
                {sorted.map((cert, index) => (
                  <Image
                    key={cert.id}
                    src={cert.image}
                    alt=""
                    fill
                    sizes="320px"
                    className={index === active ? "is-active" : undefined}
                  />
                ))}
              </div>
            </div>
            <figcaption className="cert-caption">
              {sorted[active].title[locale]}, {sorted[active].date}
            </figcaption>
          </figure>

          <ul className="cert-list">
            {sorted.map((cert, index) => (
              <li key={cert.id}>
                <a
                  className="cert-row"
                  href={LINKEDIN_CERTIFICATIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                >
                  <span>
                    <span className="cert-row__title">
                      {cert.title[locale]}
                    </span>
                    <span className="cert-row__issuer">{cert.institution}</span>
                  </span>
                  <span className="cert-row__year">{cert.date}</span>
                  <ArrowUpRight className="cert-row__arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
