import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun, X } from "lucide-react";
import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { useTheme } from "@/hooks/use-theme";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

type Props = { content: Content };

export function SiteHeader({ content }: Props) {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const scrollTo = useSmoothScroll();
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...new Set(["home", ...content.nav.links.map((link) => link.href.replace("#", ""))])];
    const nodes = ids.map((id) => document.getElementById(id)).filter((node): node is HTMLElement => !!node);
    if (!nodes.length) return;

    let observer: IntersectionObserver | null = null;
    const observe = () => {
      observer?.disconnect();
      const band = Math.round(window.innerHeight / 3);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActiveId(entry.target.id);
          }
        },
        { rootMargin: `-${band}px 0px -${window.innerHeight - band - 1}px 0px` },
      );
      for (const node of nodes) observer.observe(node);
    };
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [content.nav.links]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleNavClick = (href: string, closeMenu = false) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    scrollTo(href);
    if (closeMenu) setOpen(false);
    window.history.pushState(null, "", href);
  };

  const centerLinks = content.nav.links.filter((link) => link.href !== "#contact");

  return (
    <>
      <header className="site-header" data-scrolled={scrolled} data-menu-open={open}>
        <nav className="margens site-header-nav" aria-label={content.nav.mainAria}>
          <a
            className="site-header-brand"
            href="#home"
            aria-label={content.nav.brandAria}
            onClick={handleNavClick("#home")}
          >
            <img
              src={getAssetPath("assets/img/FM-monogram.svg")}
              alt=""
              className="site-header-logo"
              width={44}
              height={44}
            />
            <span className="sr-only">{content.hero.name}</span>
          </a>

          <div className="site-header-links">
            {centerLinks.map((link) => {
              const id = link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick(link.href)}
                  aria-current={activeId === id ? "location" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="site-header-actions">
            <a
              href="#contact"
              onClick={handleNavClick("#contact")}
              className="site-header-contact"
            >
              {content.hero.ctaSecondary}
              <ArrowUpRight className="size-[18px] -rotate-45 transition-transform duration-200" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={content.nav.menuOpen}
              aria-expanded={open}
              aria-controls="site-menu"
              className="site-header-menu-button"
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => toggleTheme()}
              aria-label={isDark ? content.nav.themeLight : content.nav.themeDark}
              className="site-header-theme-button rounded-full p-2 transition-colors hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label={content.nav.menuAria}
        inert={!open}
        className={`site-menu-overlay${open ? " is-open" : ""}`}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={content.nav.menuClose}
          className="site-menu-close"
        >
          <X className="size-4" aria-hidden="true" />
          <span>{content.nav.menuClose.toUpperCase()}</span>
        </button>

        <ul className="site-menu-list">
          {content.nav.links.map((link, index) => (
            <li key={link.href} className="site-menu-link" style={{ transitionDelay: open ? `${120 + index * 45}ms` : "0ms" }}>
              <a href={link.href} onClick={handleNavClick(link.href, true)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="site-menu-footer">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? content.nav.themeLight : content.nav.themeDark}
            className="site-menu-control"
          >
            {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
            <span>{isDark ? content.nav.themeLight : content.nav.themeDark}</span>
          </button>
          <a
            href={content.nav.localeHref}
            aria-label={content.nav.localeAria}
            className="site-menu-control"
          >
            <span>{content.nav.localeLabel}</span>
            <span>{content.nav.localeTitle}</span>
          </a>
        </div>
      </div>
    </>
  );
}
