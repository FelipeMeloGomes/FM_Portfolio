"use client";

import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "#home", key: "home" },
  { href: "#projects", key: "projects" },
  { href: "#about", key: "about" },
  { href: "#carreira", key: "career" },
  { href: "#skills", key: "skills" },
  { href: "#certifications", key: "certifications" },
  { href: "#books", key: "books" },
  { href: "#contact", key: "contact" },
] as const;

/** Folga sobre o scroll-padding para o probe alcançar a seção clicada. */
const PROBE_MARGIN = 8;

export function Navbar() {
  const t = useTranslations("navbar");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(NAV_ITEMS[0].href);
  const { scrollY } = useScroll();

  /**
   * Linha de decisão, em px do topo da viewport. Derivada do
   * `scroll-padding-top` do CSS em vez de fixa: um clique numa âncora para a
   * seção exatamente a scroll-padding px do topo, então o probe tem que ser
   * MAIOR que ele — senão a seção recém-clicada nunca satisfaz a condição e o
   * item anterior fica marcado.
   *
   * A ordem de NAV_ITEMS precisa ser a ordem do documento: `computeActive`
   * guarda o último item cujo topo já passou da linha de probe. O bloco de
   * stack (#skills) vive dentro de #about, por isso vem logo depois dele.
   *
   * Só o probe é cacheado (depende do CSS, não do conteúdo). Os offsets das
   * seções NÃO são: o layout desta página continua mudando depois do mount (as
   * capas de livro e os retratos chegam por rede), então um cache de offsets
   * envelhece e a seção clicada perde para a seguinte.
   */
  const probeRef = useRef(0);

  const readProbe = useCallback(() => {
    const padding = Number.parseFloat(
      window.getComputedStyle(document.documentElement).scrollPaddingTop
    );
    probeRef.current = (Number.isNaN(padding) ? 0 : padding) + PROBE_MARGIN;
    return probeRef.current;
  }, []);

  const computeActive = useCallback(() => {
    const last = NAV_ITEMS[NAV_ITEMS.length - 1].href;

    // No fim do documento o último trecho é o rodapé (sem id). Sem este guarda
    // uma seção final curta nunca alcança a linha de probe, porque a página não
    // tem rolagem suficiente para trazê-la até lá.
    const scrolledToEnd =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;
    if (scrolledToEnd) {
      return last;
    }

    // getBoundingClientRect já é relativo à viewport, o que evita aritmética com
    // scrollY e não depende de nenhum offset absoluto guardado.
    let current: string = NAV_ITEMS[0].href;
    for (const { href } of NAV_ITEMS) {
      const el = document.getElementById(href.slice(1));
      if (el && el.getBoundingClientRect().top <= probeRef.current) {
        current = href;
      }
    }
    return current;
  }, []);

  useEffect(() => {
    const refresh = () => {
      readProbe();
      // Recalcula o ativo junto, para deep-link (#contact na URL) já nascer certo
      // sem depender de um evento de scroll.
      setActiveHref(computeActive());
    };
    refresh();
    window.addEventListener("resize", refresh);
    // Archivo e IBM Plex Mono chegam por next/font e podem mudar o CSS.
    void document.fonts.ready.then(refresh, () => {});

    return () => {
      window.removeEventListener("resize", refresh);
    };
  }, [readProbe, computeActive]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 8);
    setActiveHref(computeActive());
  });

  const navItems = NAV_ITEMS.map((item) => ({
    href: item.href,
    label: t(item.key),
  }));

  return (
    <>
      <m.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={cn("site-header", scrolled && "is-scrolled")}
      >
        <div className="wrap nav">
          <Link href="/" className="brand">
            <span className="brand__name">{t("brand")}</span>
          </Link>

          <div className="nav__right">
            <nav className="nav__links" aria-label={t("mainNav")}>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={
                    item.href === activeHref ? "true" : undefined
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <LanguageToggle />
            <ThemeToggle />

            <button
              type="button"
              className="icon-btn menu-btn"
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={menuOpen}
              aria-controls="mobileNav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </m.header>

      <nav
        className="mobile-nav"
        id="mobileNav"
        data-open={menuOpen}
        aria-label={t("mobileNav")}
        aria-hidden={!menuOpen}
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
