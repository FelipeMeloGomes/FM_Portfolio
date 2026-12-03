"use client";

import { ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

const ContactForm = dynamic(
  () => import("@/components/contact-form").then((mod) => mod.ContactForm),
  {
    ssr: false,
    loading: () => <div className="contact__form-loading" />,
  }
);

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="contact" aria-labelledby="contactTitle">
      <div className="wrap contact__inner">
        <h2 className="contact__title" id="contactTitle">
          {t("title")}
        </h2>
        <p className="contact__note">{t("subtitle")}</p>

        <div className="contact__bottom">
          <div className="contact__actions">
            <a
              className="btn btn--primary"
              href="https://www.linkedin.com/in/felipemelog/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("cta")}
            </a>
            <a
              className="btn btn--ghost"
              href="https://github.com/FelipeMelogomes"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("githubCta")}
            </a>
          </div>

          <div className="contact__links">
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
            <a href="mailto:felipemelog@gmail.com">
              Email <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="contact__form">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
