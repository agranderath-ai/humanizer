"use client";

import * as React from "react";
import { GraduationCap, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/components/auth-provider";

const fakultaeten = [
  "Wirtschaftsinformatik",
  "Betriebswirtschaftslehre",
  "Informatik",
  "Wirtschaftswissenschaften",
  "Marketing & Kommunikation",
  "Data Science",
  "Design & Medien",
];

export default function LoginPage() {
  const { login } = useAuth();
  const [name, setName] = React.useState("Leon Müller");
  const [fakultaet, setFakultaet] = React.useState("Wirtschaftsinformatik");
  const [passwort, setPasswort] = React.useState("vision-demo");
  const [zeigePasswort, setZeigePasswort] = React.useState(false);
  const [fehler, setFehler] = React.useState<string | null>(null);
  const [lade, setLade] = React.useState(false);

  React.useEffect(() => {
    document.title = "Anmelden – Vision";
  }, []);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !fakultaet.trim() || !passwort.trim()) {
      setFehler("Bitte alle Felder ausfüllen.");
      return;
    }
    setFehler(null);
    setLade(true);
    setTimeout(() => {
      login(name.trim(), fakultaet);
    }, 350);
  }

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-indigo-50 via-white to-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <GraduationCap className="h-7 w-7 text-primary-foreground" />
            </div>
            <span className="text-4xl font-semibold tracking-tight text-foreground">
              Vision
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Lern- und Kommunikationsplattform für Studierende und Dozierende.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="bg-white rounded-2xl border border-border shadow-xl shadow-slate-200/60 p-8 space-y-5"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="Vor- und Nachname"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fakultaet">Fakultät</Label>
            <Select value={fakultaet} onValueChange={setFakultaet}>
              <SelectTrigger id="fakultaet">
                <SelectValue placeholder="Fakultät auswählen" />
              </SelectTrigger>
              <SelectContent>
                {fakultaeten.map((f) => (
                  <SelectItem key={f} value={f}>
                    {f}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="passwort">Passwort</Label>
            <div className="relative">
              <Input
                id="passwort"
                type={zeigePasswort ? "text" : "password"}
                placeholder="••••••••"
                value={passwort}
                onChange={(e) => setPasswort(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setZeigePasswort((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 inline-flex items-center justify-center text-muted-foreground hover:text-foreground rounded-md"
                aria-label={zeigePasswort ? "Passwort verbergen" : "Passwort anzeigen"}
              >
                {zeigePasswort ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {fehler && (
            <p className="text-sm text-error" role="alert">
              {fehler}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={lade}>
            {lade ? "Anmelden ..." : "Anmelden"}
          </Button>

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
            <a href="#" className="hover:text-foreground">
              Passwort vergessen?
            </a>
            <a href="#" className="hover:text-foreground">
              Hilfe & Support
            </a>
          </div>
        </form>

        <p className="text-center text-xs text-muted-foreground mt-6">
          © {new Date().getFullYear()} Vision · Eine integrierte Lernplattform
        </p>
      </div>
    </main>
  );
}
