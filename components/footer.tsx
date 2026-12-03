"use client";

import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <span>
          © {year} <b>Felipe Melo Gomes</b>
        </span>
        <span>{t("role")}</span>
        <span>{t("builtWith")}</span>
      </div>
    </footer>
  );
}
