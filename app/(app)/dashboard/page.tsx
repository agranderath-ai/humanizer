"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Calendar as CalendarIcon } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/dashboard/timeline";
import { KursCard } from "@/components/dashboard/kurs-card";
import { AufgabenListe } from "@/components/dashboard/aufgaben-liste";
import { kurse, events } from "@/lib/mock-data";
import { useAuth } from "@/components/auth-provider";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

const eventTypFarbe: Record<string, string> = {
  vorlesung: "bg-blue-500",
  abgabe: "bg-amber-500",
  zoom: "bg-emerald-500",
  privat: "bg-slate-400",
};

export default function DashboardPage() {
  const { user } = useAuth();

  React.useEffect(() => {
    document.title = "Dashboard – Vision";
  }, []);

  const heute = new Date();
  const naechsteEvents = [...events]
    .filter((e) => new Date(e.datum + "T" + e.startZeit) >= heute || e.datum === heute.toISOString().slice(0, 10))
    .sort(
      (a, b) =>
        new Date(a.datum + "T" + a.startZeit).getTime() -
        new Date(b.datum + "T" + b.startZeit).getTime()
    )
    .slice(0, 4);

  const begruessung = (() => {
    const h = heute.getHours();
    if (h < 11) return "Guten Morgen";
    if (h < 18) return "Hallo";
    return "Guten Abend";
  })();

  return (
    <div className="px-6 lg:px-8 py-8 max-w-[1400px] mx-auto w-full">
      <PageHeader
        title={`${begruessung}, ${user?.name?.split(" ")[0] ?? ""} 👋`}
        description="Hier ist dein heutiger Überblick. Bleib dran – du machst Fortschritte."
        actions={
          <Button asChild>
            <Link href="/kalender">
              <Plus className="h-4 w-4" />
              Termin
            </Link>
          </Button>
        }
      />

      <div className="space-y-8">
        <Timeline />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">
                Meine Kurse
              </h2>
              <Link
                href="/kurse"
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Alle anzeigen
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {kurse.map((k) => (
                <KursCard key={k.id} kurs={k} />
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <AufgabenListe limit={5} />

            <Card className="p-0 overflow-hidden">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Demnächst
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Nächste Termine
                  </p>
                </div>
                <Link
                  href="/kalender"
                  className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <CalendarIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
              <ul className="divide-y divide-border">
                {naechsteEvents.map((e) => (
                  <li
                    key={e.id}
                    className="px-5 py-3 flex items-start gap-3"
                  >
                    <span
                      className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${
                        eventTypFarbe[e.typ]
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground line-clamp-1">
                        {e.titel}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(e.datum)} · {e.startZeit}
                        {e.ort ? ` · ${e.ort}` : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
