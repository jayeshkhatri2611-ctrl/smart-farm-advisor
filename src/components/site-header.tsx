import { Link } from "@tanstack/react-router";
import { Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";

export function SiteHeader() {
  const [lang, setLang] = useLang();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sprout className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold text-foreground">{t.appName[lang]}</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            to="/"
            className="hidden rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary sm:inline-block"
            activeProps={{ className: "bg-secondary" }}
          >
            {t.home[lang]}
          </Link>
          <Link
            to="/dashboard"
            className="hidden rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary sm:inline-block"
            activeProps={{ className: "bg-secondary" }}
          >
            {t.dashboard[lang]}
          </Link>
          <div className="ml-2 inline-flex overflow-hidden rounded-md border border-border">
            <Button
              type="button"
              variant={lang === "en" ? "default" : "ghost"}
              size="sm"
              className="rounded-none"
              onClick={() => setLang("en")}
            >
              EN
            </Button>
            <Button
              type="button"
              variant={lang === "hi" ? "default" : "ghost"}
              size="sm"
              className="rounded-none"
              onClick={() => setLang("hi")}
            >
              हिं
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
