import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Moon, Sun, X } from "lucide-react";
import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { useTheme } from "@/hooks/use-theme";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { cn } from "@/lib/utils";

type Props = { content: Content };

// Shrinking gaps (28ms down to 12ms): last item (124ms + 240ms) lands with the 360ms circle; exit has 0ms delay.
const MENU_ITEM_DELAYS = [24, 52, 76, 96, 112, 124];

export function SiteHeader({ content }: Props) {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const scrollTo = useSmoothScroll();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isDark = theme === "dark";

  const syncMenuOrigin = useCallback(() => {
    const button = menuButtonRef.current;
    const overlay = overlayRef.current;
    if (!button || !overlay) return;
    const rect = button.getBoundingClientRect();
    overlay.style.setProperty("--menu-origin-x", `${rect.left + rect.width / 2}px`);
    overlay.style.setProperty("--menu-origin-y", `${rect.top + rect.height / 2}px`);
  }, []);

  useEffect(() => {
    syncMenuOrigin();
    window.addEventListener("resize", syncMenuOrigin);
    return () => window.removeEventListener("resize", syncMenuOrigin);
  }, [syncMenuOrigin]);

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
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key === "Tab") {
        const overlay = overlayRef.current;
        if (!overlay) return;
        const focusables = Array.from(
          overlay.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'),
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      menuButton?.focus({ preventScroll: true });
    };
  }, [open]);

  const handleNavClick = (href: string, closeMenu = false) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    if (closeMenu) {
      setOpen(false);
      document.body.style.overflow = "";
    }
    scrollTo(href);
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
              <ArrowUpRight className="site-header-contact-arrow size-[18px] -rotate-45" aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                syncMenuOrigin();
                setOpen(true);
              }}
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
              className="site-header-theme-button rounded-full p-2 hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      <div
        ref={overlayRef}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label={content.nav.menuAria}
        inert={!open}
        className={cn("site-menu-overlay", open && "is-open")}
      >
        <button
          ref={closeButtonRef}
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
            <li
              key={link.href}
              className="site-menu-link"
              style={{ ["--menu-item-delay" as string]: `${MENU_ITEM_DELAYS[Math.min(index, MENU_ITEM_DELAYS.length - 1)]}ms` }}
            >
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
