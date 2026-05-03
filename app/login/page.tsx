"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { fakultäten } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("Leon Müller");
  const [fakultät, setFakultät] = useState("Wirtschaftsinformatik");
  const [passwort, setPasswort] = useState("");
  const [zeigePasswort, setZeigePasswort] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Anmelden · Vision";
  }, []);

  useEffect(() => {
    if (isAuthenticated) router.replace("/dashboard");
  }, [isAuthenticated, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    login(name, fakultät);
    setTimeout(() => router.push("/dashboard"), 100);
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left visual panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-indigo-600 to-violet-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-300/20 blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center font-bold text-xl">
              V
            </div>
            <span className="text-xl font-semibold tracking-tight">Vision</span>
          </div>
          <div>
            <h2 className="text-4xl font-bold leading-tight max-w-md">
              Lernen. Kommunizieren. Wachsen.
            </h2>
            <p className="mt-4 text-white/80 max-w-md">
              Die moderne Lern- und Kommunikationsplattform für Studierende und
              Lehrende — alles was du brauchst, in einer Oberfläche.
            </p>
            <div className="mt-12 flex gap-8 text-sm">
              <Stat value="4.500+" label="Studierende" />
              <Stat value="120" label="Kurse" />
              <Stat value="98%" label="Zufriedenheit" />
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8 flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center font-bold text-white">
              V
            </div>
            <span className="text-xl font-semibold tracking-tight">Vision</span>
          </div>

          <h1 className="text-2xl font-bold text-text-primary tracking-tight">
            Willkommen zurück
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            Melde dich mit deinem Vision-Konto an.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <Field label="Name">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Vor- und Nachname"
                required
              />
            </Field>

            <Field label="Fakultät">
              <select
                value={fakultät}
                onChange={(e) => setFakultät(e.target.value)}
                className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              >
                {fakultäten.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Passwort">
              <div className="relative">
                <Input
                  type={zeigePasswort ? "text" : "password"}
                  value={passwort}
                  onChange={(e) => setPasswort(e.target.value)}
                  placeholder="••••••••"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setZeigePasswort((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={zeigePasswort ? "Passwort verbergen" : "Passwort anzeigen"}
                >
                  {zeigePasswort ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </Field>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-text-secondary">
                <input type="checkbox" className="rounded border-border" />
                Angemeldet bleiben
              </label>
              <a href="#" className="text-primary hover:underline">
                Passwort vergessen?
              </a>
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Wird angemeldet…" : "Anmelden"}
            </Button>

            <p className="text-center text-xs text-text-secondary mt-6">
              Noch kein Konto?{" "}
              <a href="#" className="text-primary hover:underline">
                Registrieren
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-text-primary mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-white/70 mt-0.5">{label}</div>
    </div>
  );
}
