"use client";

import { useEffect, useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { useAuth } from "@/lib/auth-context";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { fakultäten, Status } from "@/lib/mock-data";
import { Bell, Lock, User, Palette, Globe, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Section = "profil" | "konto" | "benachrichtigungen" | "darstellung" | "sprache";

const sections = [
  { id: "profil" as const, label: "Profil", icon: User },
  { id: "konto" as const, label: "Konto & Sicherheit", icon: Lock },
  { id: "benachrichtigungen" as const, label: "Benachrichtigungen", icon: Bell },
  { id: "darstellung" as const, label: "Darstellung", icon: Palette },
  { id: "sprache" as const, label: "Sprache & Region", icon: Globe },
];

export default function EinstellungenPage() {
  const { user, login } = useAuth();
  const [section, setSection] = useState<Section>("profil");

  useEffect(() => {
    document.title = "Einstellungen · Vision";
  }, []);

  if (!user) return null;

  return (
    <Shell>
      <div className="px-8 py-6 max-w-[1400px] mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">
            Einstellungen
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Verwalte dein Profil, Benachrichtigungen und Vorlieben.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
          <nav className="space-y-1">
            {sections.map((s) => {
              const Icon = s.icon;
              const active = section === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-text-secondary hover:bg-slate-100 hover:text-text-primary",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {s.label}
                </button>
              );
            })}
          </nav>

          <div>
            {section === "profil" && <ProfilSection user={user} onSave={login} />}
            {section === "konto" && <KontoSection />}
            {section === "benachrichtigungen" && <BenachrichtigungenSection />}
            {section === "darstellung" && <DarstellungSection />}
            {section === "sprache" && <SpracheSection />}
          </div>
        </div>
      </div>
    </Shell>
  );
}

function ProfilSection({
  user,
  onSave,
}: {
  user: ReturnType<typeof useAuth>["user"];
  onSave: (name: string, fakultät: string) => void;
}) {
  const [name, setName] = useState(user?.name || "");
  const [fakultät, setFakultät] = useState(user?.fakultät || "");
  const [email, setEmail] = useState(user?.email || "");
  const [status, setStatus] = useState<Status>(user?.status || "online");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(name, fakultät);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="rounded-xl border border-border bg-white">
      <div className="px-6 py-5 border-b border-border">
        <h2 className="text-base font-semibold text-text-primary">Persönliche Daten</h2>
        <p className="text-xs text-text-secondary mt-1">
          Diese Informationen werden anderen Nutzern angezeigt.
        </p>
      </div>
      <form onSubmit={handleSave} className="p-6 space-y-5">
        <div className="flex items-center gap-4">
          <Avatar name={name} size="lg" status={status} />
          <div>
            <div className="text-sm font-semibold text-text-primary">
              Profilbild
            </div>
            <div className="text-xs text-text-secondary mt-0.5">
              Initialen werden automatisch generiert.
            </div>
            <Button type="button" variant="outline" size="sm" className="mt-2">
              Bild ändern
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Name">
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="E-Mail">
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Field label="Fakultät">
            <select
              value={fakultät}
              onChange={(e) => setFakultät(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              {fakultäten.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Status">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              <option value="online">Online</option>
              <option value="abwesend">Abwesend</option>
              <option value="offline">Offline</option>
            </select>
          </Field>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
          {saved && (
            <span className="text-sm text-success flex items-center gap-1">
              <Check className="h-4 w-4" />
              Gespeichert
            </span>
          )}
          <Button type="submit">Änderungen speichern</Button>
        </div>
      </form>
    </div>
  );
}

function KontoSection() {
  return (
    <div className="rounded-xl border border-border bg-white">
      <div className="px-6 py-5 border-b border-border">
        <h2 className="text-base font-semibold text-text-primary">Konto & Sicherheit</h2>
      </div>
      <div className="p-6 space-y-5">
        <Field label="Aktuelles Passwort">
          <Input type="password" placeholder="••••••••" />
        </Field>
        <Field label="Neues Passwort">
          <Input type="password" placeholder="••••••••" />
        </Field>
        <Field label="Neues Passwort bestätigen">
          <Input type="password" placeholder="••••••••" />
        </Field>
        <div className="pt-2 border-t border-border flex justify-end">
          <Button>Passwort ändern</Button>
        </div>

        <div className="pt-6 border-t border-border">
          <h3 className="text-sm font-semibold text-text-primary">Zwei-Faktor-Authentifizierung</h3>
          <p className="text-xs text-text-secondary mt-1">
            Zusätzliche Sicherheit für dein Vision-Konto.
          </p>
          <Button variant="outline" className="mt-3">
            2FA aktivieren
          </Button>
        </div>
      </div>
    </div>
  );
}

function BenachrichtigungenSection() {
  const items = [
    { label: "Neue Nachrichten", desc: "Wenn dir jemand schreibt" },
    { label: "Aufgaben & Deadlines", desc: "Erinnerungen 24h vor Abgabe" },
    { label: "Kurs-Ankündigungen", desc: "Wenn Dozenten neue Posts veröffentlichen" },
    { label: "Wöchentliche Zusammenfassung", desc: "Jeden Montagmorgen per Mail" },
  ];
  return (
    <div className="rounded-xl border border-border bg-white">
      <div className="px-6 py-5 border-b border-border">
        <h2 className="text-base font-semibold text-text-primary">Benachrichtigungen</h2>
      </div>
      <ul className="divide-y divide-border">
        {items.map((it, i) => (
          <li key={it.label} className="px-6 py-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-text-primary">{it.label}</div>
              <div className="text-xs text-text-secondary mt-0.5">{it.desc}</div>
            </div>
            <Toggle defaultOn={i % 2 === 0} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function DarstellungSection() {
  const [theme, setTheme] = useState("hell");
  const opts = [
    { id: "hell", label: "Hell" },
    { id: "dunkel", label: "Dunkel (bald verfügbar)" },
    { id: "system", label: "Systemeinstellung" },
  ];
  return (
    <div className="rounded-xl border border-border bg-white">
      <div className="px-6 py-5 border-b border-border">
        <h2 className="text-base font-semibold text-text-primary">Darstellung</h2>
      </div>
      <div className="p-6 space-y-3">
        {opts.map((o) => (
          <label
            key={o.id}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer transition-colors",
              theme === o.id
                ? "border-primary bg-primary/5"
                : "border-border hover:bg-slate-50",
            )}
          >
            <input
              type="radio"
              name="theme"
              value={o.id}
              checked={theme === o.id}
              onChange={(e) => setTheme(e.target.value)}
              disabled={o.id === "dunkel"}
              className="accent-primary"
            />
            <span className="text-sm text-text-primary">{o.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function SpracheSection() {
  return (
    <div className="rounded-xl border border-border bg-white">
      <div className="px-6 py-5 border-b border-border">
        <h2 className="text-base font-semibold text-text-primary">Sprache & Region</h2>
      </div>
      <div className="p-6 space-y-4">
        <Field label="Sprache">
          <select className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
            <option>Deutsch</option>
            <option>English</option>
            <option>Français</option>
          </select>
        </Field>
        <Field label="Zeitzone">
          <select className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
            <option>Europa/Berlin (UTC+1)</option>
            <option>Europa/Wien (UTC+1)</option>
            <option>Europa/Zürich (UTC+1)</option>
          </select>
        </Field>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-text-primary mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function Toggle({ defaultOn }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      className={cn(
        "relative h-6 w-11 rounded-full transition-colors",
        on ? "bg-primary" : "bg-slate-300",
      )}
      aria-pressed={on}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
          on && "translate-x-5",
        )}
      />
    </button>
  );
}
