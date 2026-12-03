"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const newLocale = locale === "pt" ? "en" : "pt";
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="locale"
      aria-label={
        locale === "pt" ? "Switch to English" : "Mudar para Português"
      }
    >
      <span className={locale === "pt" ? "is-active" : ""}>PT</span>
      <span aria-hidden="true"> / </span>
      <span className={locale === "en" ? "is-active" : ""}>EN</span>
    </button>
  );
}
