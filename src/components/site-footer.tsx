import type { Content } from "@/content/pt";
import { Separator } from "@/components/ui/separator";

type Props = { content: Content };

export function SiteFooter({ content }: Props) {
  const year = new Date().getFullYear();
  return (
    <footer className="pb-10">
      <div className="container-page">
        <Separator className="mb-6" />
        <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} <span className="font-medium text-foreground/85">{content.hero.name}</span>
          </p>
          <p>{content.footer.role}</p>
          <p>{content.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
