import { useEffect, useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import type { Content } from "@/content/pt";
import { getAssetPath } from "@/lib/site";
import { useTheme } from "@/hooks/use-theme";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type Props = { content: Content };

export function SiteHeader({ content }: Props) {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollTo = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = theme === "dark";

  const handleNavClick = (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    scrollTo(href);
    setOpen(false);
    window.history.pushState(null, "", href);
  };

  return (
    <header
      className={[
        "sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300",
        scrolled ? "border-border bg-background/90" : "border-transparent bg-background/75",
      ].join(" ")}
    >
      <div className="container-page flex h-[4.25rem] items-center justify-between gap-6">
        <a
          className="inline-flex min-w-0 items-center gap-3"
          href="#home"
          aria-label={content.nav.brandAria}
          onClick={handleNavClick("#home")}
        >
          <img
            src={getAssetPath("assets/img/logo.webp")}
            alt=""
            className="size-8 rounded-full object-cover"
            width={32}
            height={32}
          />
          <span className="truncate text-sm font-semibold tracking-tight text-foreground">
            {content.hero.name}
          </span>
        </a>

        <div className="flex items-center gap-1">
          <nav className="mr-2 hidden items-center gap-1 md:flex" aria-label={content.nav.mainAria}>
            {content.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick(link.href)}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Button asChild variant="ghost" size="sm" className="hidden px-2.5 font-mono text-xs text-muted-foreground md:inline-flex">
            <a href={content.nav.localeHref} title={content.nav.localeTitle} aria-label={content.nav.localeAria}>
              {content.nav.localeLabel}
            </a>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={isDark ? content.nav.themeLight : content.nav.themeDark}
            className="text-muted-foreground"
          >
            {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </Button>

          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={open ? content.nav.menuClose : content.nav.menuOpen}
                  className="text-muted-foreground"
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(20rem,85vw)]">
                <SheetHeader className="pr-8">
                  <SheetTitle className="text-base tracking-tight">{content.hero.name}</SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col" aria-label={content.nav.menuAria}>
                  {content.nav.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={handleNavClick(link.href)}
                      className="rounded-md px-2 py-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ))}
                  <Separator className="my-4" />
                  <a
                    href={content.nav.localeHref}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-2 py-3 font-mono text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    aria-label={content.nav.localeAria}
                  >
                    {content.nav.localeLabel} — {content.nav.localeTitle}
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
