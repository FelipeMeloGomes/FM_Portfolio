import type { Locale } from "@/content/pt";

const WHATSAPP_NUMBER = "5564992600637";

const WHATSAPP_MESSAGES: Record<Locale, string> = {
  pt: "Olá, Felipe Melo Gomes! Vim pelo seu portfólio e gostaria de conversar.",
  en: "Hi, Felipe Melo Gomes! I came across your portfolio and would like to talk.",
};

export function getWhatsAppUrl(locale: Locale, message = WHATSAPP_MESSAGES[locale]): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getAssetPath(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const clean = path.replace(/^\//, "");
  return `${base}${clean}`;
}

export function getLocale(): "pt" | "en" {
  const w = window as Window & { __PORTFOLIO_LOCALE__?: string };
  return w.__PORTFOLIO_LOCALE__ === "en" ? "en" : "pt";
}
