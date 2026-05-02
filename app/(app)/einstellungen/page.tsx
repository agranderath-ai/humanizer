"use client";

import * as React from "react";
import { Bell, Lock, Palette, User, Mail, LogOut } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/components/auth-provider";
import { cn, getInitials } from "@/lib/utils";

export default function EinstellungenPage() {
  const { user, logout, setStatus } = useAuth();
  const [name, setName] = React.useState(user?.name ?? "");
  const [email, setEmail] = React.useState(user?.email ?? "");
  const [fakultaet, setFakultaet] = React.useState(user?.fakultaet ?? "");
  const [theme, setTheme] = React.useState<"hell" | "dunkel" | "system">(
    "system"
  );
  const [benachrichtigungen, setBenachrichtigungen] = React.useState({
    email: true,
    push: true,
    chats: true,
    abgaben: true,
  });
  const [gespeichert, setGespeichert] = React.useState(false);

  React.useEffect(() => {
    document.title = "Einstellungen – Vision";
  }, []);

  if (!user) return null;

  function speichern(e: React.FormEvent) {
    e.preventDefault();
    setGespeichert(true);
    setTimeout(() => setGespeichert(false), 2000);
  }

  return (
    <div className="px-6 lg:px-8 py-8 max-w-4xl mx-auto w-full">
      <PageHeader
        title="Einstellungen"
        description="Verwalte dein Profil, Benachrichtigungen und Sicherheitseinstellungen."
      />

      <div className="space-y-6">
        <Card className="p-6">
          <SectionTitle icon={User} title="Profil" />
          <form onSubmit={speichern} className="space-y-5">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="h-20 w-20 rounded-full bg-primary text-primary-foreground text-xl font-semibold flex items-center justify-center">
                  {getInitials(user.name)}
                </div>
                <span
                  className={cn(
                    "absolute bottom-1 right-1 h-4 w-4 rounded-full ring-2 ring-white",
                    user.status === "online"
                      ? "bg-emerald-500"
                      : user.status === "abwesend"
                      ? "bg-amber-500"
                      : "bg-slate-400"
                  )}
                />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Profilbild</p>
                <p className="text-xs text-muted-foreground">
                  Lade ein Bild hoch oder nutze deine Initialen.
                </p>
                <div className="flex gap-2 pt-2">
                  <Button type="button" variant="outline" size="sm">
                    Bild hochladen
                  </Button>
                  <Button type="button" variant="ghost" size="sm">
                    Entfernen
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="p-name">Name</Label>
                <Input
                  id="p-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-email">E-Mail</Label>
                <Input
                  id="p-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-fak">Fakultät</Label>
                <Input
                  id="p-fak"
                  value={fakultaet}
                  onChange={(e) => setFakultaet(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-status">Status</Label>
                <Select
                  value={user.status}
                  onValueChange={(v) =>
                    setStatus(v as "online" | "abwesend" | "offline")
                  }
                >
                  <SelectTrigger id="p-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online">Online</SelectItem>
                    <SelectItem value="abwesend">Abwesend</SelectItem>
                    <SelectItem value="offline">Offline</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              {gespeichert && (
                <span className="text-xs text-success">
                  Änderungen gespeichert.
                </span>
              )}
              <Button type="submit">Speichern</Button>
            </div>
          </form>
        </Card>

        <Card className="p-6">
          <SectionTitle icon={Bell} title="Benachrichtigungen" />
          <div className="space-y-3">
            <Toggle
              label="E-Mail-Benachrichtigungen"
              description="Wöchentliche Zusammenfassung und wichtige Updates per Mail."
              checked={benachrichtigungen.email}
              onChange={(v) =>
                setBenachrichtigungen((b) => ({ ...b, email: v }))
              }
            />
            <Toggle
              label="Push-Benachrichtigungen"
              description="Sofortige Benachrichtigungen im Browser."
              checked={benachrichtigungen.push}
              onChange={(v) =>
                setBenachrichtigungen((b) => ({ ...b, push: v }))
              }
            />
            <Toggle
              label="Neue Chat-Nachrichten"
              description="Sound und Banner bei eingehender Nachricht."
              checked={benachrichtigungen.chats}
              onChange={(v) =>
                setBenachrichtigungen((b) => ({ ...b, chats: v }))
              }
            />
            <Toggle
              label="Abgabe-Erinnerungen"
              description="Erinnerung 24 Std. vor jeder Deadline."
              checked={benachrichtigungen.abgaben}
              onChange={(v) =>
                setBenachrichtigungen((b) => ({ ...b, abgaben: v }))
              }
            />
          </div>
        </Card>

        <Card className="p-6">
          <SectionTitle icon={Palette} title="Erscheinungsbild" />
          <div className="space-y-2 max-w-sm">
            <Label htmlFor="theme">Farbschema</Label>
            <Select
              value={theme}
              onValueChange={(v) => setTheme(v as typeof theme)}
            >
              <SelectTrigger id="theme">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hell">Hell</SelectItem>
                <SelectItem value="dunkel">Dunkel</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground pt-1">
              Vorschau – Dunkelmodus folgt in einer kommenden Version.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <SectionTitle icon={Lock} title="Sicherheit" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pw-alt">Aktuelles Passwort</Label>
              <Input id="pw-alt" type="password" placeholder="••••••••" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pw-neu">Neues Passwort</Label>
              <Input id="pw-neu" type="password" placeholder="••••••••" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-md border border-border bg-muted/30 p-4">
            <div>
              <p className="text-sm font-medium">
                Zwei-Faktor-Authentifizierung
              </p>
              <p className="text-xs text-muted-foreground">
                Schütze dein Konto zusätzlich per Authenticator-App.
              </p>
            </div>
            <Button variant="outline" size="sm">
              Aktivieren
            </Button>
          </div>
          <div className="flex justify-end pt-4">
            <Button variant="outline">Passwort ändern</Button>
          </div>
        </Card>

        <Card className="p-6 border-red-200 bg-red-50/40">
          <SectionTitle icon={Mail} title="Kontaktwege" />
          <p className="text-sm text-muted-foreground">
            Verwaltete Kontakt-Mail: <strong>{user.email}</strong>
          </p>
          <div className="flex items-center justify-end pt-4">
            <Button
              variant="destructive"
              onClick={logout}
              className="inline-flex items-center"
            >
              <LogOut className="h-4 w-4" />
              Abmelden
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  title,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2.5 mb-5">
      <div className="h-8 w-8 rounded-md bg-primary/10 text-primary flex items-center justify-center">
        <Icon className="h-4 w-4" />
      </div>
      <h2 className="text-base font-semibold">{title}</h2>
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label className="flex items-start justify-between gap-4 p-3 rounded-md hover:bg-muted/40 cursor-pointer">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-6 w-11 rounded-full transition-colors shrink-0",
          checked ? "bg-primary" : "bg-slate-200"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            checked && "translate-x-5"
          )}
        />
      </button>
    </label>
  );
}
