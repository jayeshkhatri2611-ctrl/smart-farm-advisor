import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sprout, CloudSun, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SiteHeader } from "@/components/site-header";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smart Agri Advisor — Personalized crop advice" },
      {
        name: "description",
        content:
          "AI-powered agriculture assistant. Get tailored crop, soil, and weather recommendations in English or Hindi.",
      },
      { property: "og:title", content: "Smart Agri Advisor" },
      {
        property: "og:description",
        content: "Personalized crop advice for farmers based on soil, crop and weather.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [lang] = useLang();
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:py-20">
        <section className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            <Sprout className="h-3.5 w-3.5" />
            {t.appName[lang]}
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {t.hero[lang]}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t.tagline[lang]}
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <Link to="/dashboard">
                {t.openDashboard[lang]}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="mt-16 grid gap-5 sm:mt-24 sm:grid-cols-3">
          {[
            { icon: Sprout, title: t.feature1Title[lang], body: t.feature1Body[lang] },
            { icon: CloudSun, title: t.feature2Title[lang], body: t.feature2Body[lang] },
            { icon: Languages, title: t.feature3Title[lang], body: t.feature3Body[lang] },
          ].map((f, i) => (
            <Card key={i} className="border-border">
              <CardContent className="pt-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </CardContent>
            </Card>
          ))}
        </section>
      </main>
    </div>
  );
}
