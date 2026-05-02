import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import {
  Wheat,
  Droplets,
  Bug,
  Sprout,
  CloudRain,
  Leaf,
  Shield,
  Send,
  Loader2,
  Cloud,
  Thermometer,
  Wind,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import { chatReply, type Recommendation, type Weather } from "@/lib/recommendations";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Smart Agri Advisor" },
      {
        name: "description",
        content:
          "Enter your crop, soil and weather to get instant farming recommendations and chat with the AI assistant.",
      },
      { property: "og:title", content: "Dashboard — Smart Agri Advisor" },
      {
        property: "og:description",
        content: "Personalized crop recommendations and AI farming assistant.",
      },
    ],
  }),
  component: Dashboard,
});

const ICONS = {
  wheat: Wheat,
  droplets: Droplets,
  bug: Bug,
  sprout: Sprout,
  "cloud-rain": CloudRain,
  leaf: Leaf,
  shield: Shield,
} as const;

function Dashboard() {
  const [lang] = useLang();
  const [crop, setCrop] = useState("");
  const [soil, setSoil] = useState("");
  const [weather, setWeather] = useState<Weather | "">("");
  const [loading, setLoading] = useState(false);
  const [recs, setRecs] = useState<Recommendation[] | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!crop.trim() || !soil.trim() || !weather) {
      toast.error(t.empty[lang]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ crop: crop.trim(), soil: soil.trim(), weather }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? `HTTP ${res.status}`);
      }
      const data = (await res.json()) as { recommendations: Recommendation[] };
      setRecs(data.recommendations);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t.dashboard[lang]}
        </h1>

        <WeatherWidget lang={lang} />

        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          {/* Form */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>{t.formTitle[lang]}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="crop">{t.crop[lang]}</Label>
                  <Input
                    id="crop"
                    value={crop}
                    onChange={(e) => setCrop(e.target.value)}
                    placeholder={t.cropPh[lang]}
                    maxLength={100}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="soil">{t.soil[lang]}</Label>
                  <Input
                    id="soil"
                    value={soil}
                    onChange={(e) => setSoil(e.target.value)}
                    placeholder={t.soilPh[lang]}
                    maxLength={100}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weather">{t.weather[lang]}</Label>
                  <Select value={weather} onValueChange={(v) => setWeather(v as Weather)}>
                    <SelectTrigger id="weather" className="h-11">
                      <SelectValue placeholder={t.weatherSelect[lang]} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low_rain">{t.low_rain[lang]}</SelectItem>
                      <SelectItem value="normal">{t.normal[lang]}</SelectItem>
                      <SelectItem value="humid">{t.humid[lang]}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" disabled={loading} size="lg" className="h-12 w-full text-base">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      {t.loading[lang]}
                    </>
                  ) : (
                    t.submit[lang]
                  )}
                </Button>
              </form>

              {/* Results */}
              <div className="mt-8">
                <h2 className="mb-3 text-lg font-semibold text-foreground">{t.results[lang]}</h2>
                {recs === null ? (
                  <p className="rounded-md border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    {t.noResults[lang]}
                  </p>
                ) : recs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">—</p>
                ) : (
                  <ul className="space-y-3">
                    {recs.map((r) => {
                      const Icon = ICONS[r.icon] ?? Leaf;
                      const isWarn = r.category === "warning";
                      return (
                        <li
                          key={r.id}
                          className={`flex gap-3 rounded-lg border p-4 ${
                            isWarn
                              ? "border-destructive/30 bg-destructive/5"
                              : "border-border bg-card"
                          }`}
                        >
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                              isWarn
                                ? "bg-destructive/10 text-destructive"
                                : "bg-primary/10 text-primary"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h3 className="font-semibold text-foreground">{r.title[lang]}</h3>
                            <p className="mt-1 text-sm text-muted-foreground">{r.detail[lang]}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Chatbot */}
          <Chatbot lang={lang} />
        </div>
      </main>
    </div>
  );
}

function WeatherWidget({ lang }: { lang: "en" | "hi" }) {
  return (
    <Card className="mt-6 border-border bg-gradient-to-br from-secondary to-background">
      <CardContent className="flex flex-wrap items-center justify-between gap-4 py-5">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Cloud className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {t.weatherToday[lang]}
            </p>
            <p className="text-lg font-semibold text-foreground">
              {lang === "hi" ? "आंशिक रूप से बादल" : "Partly cloudy"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm text-foreground">
          <span className="flex items-center gap-2">
            <Thermometer className="h-4 w-4 text-primary" />
            28°C
          </span>
          <span className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-primary" />
            {lang === "hi" ? "नमी" : "Humidity"} 65%
          </span>
          <span className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-primary" />
            12 km/h
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

interface ChatMsg {
  role: "user" | "bot";
  text: string;
}

function Chatbot({ lang }: { lang: "en" | "hi" }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: "bot", text: t.chatGreet[lang] }]);
  }, [lang]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const reply = chatReply(text, lang);
    setMessages((m) => [...m, { role: "user", text }, { role: "bot", text: reply }]);
    setInput("");
  }

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sprout className="h-5 w-5 text-primary" />
          {t.chatTitle[lang]}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex h-[480px] flex-col">
        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto pr-1">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-sm ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={send} className="mt-3 flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.chatPh[lang]}
            maxLength={300}
          />
          <Button type="submit" size="icon" aria-label={t.send[lang]}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
