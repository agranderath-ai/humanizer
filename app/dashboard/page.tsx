"use client";

import { useEffect } from "react";
import { Shell } from "@/components/layout/Shell";
import { Timeline } from "@/components/dashboard/Timeline";
import { KursCard } from "@/components/dashboard/KursCard";
import { AufgabenListe } from "@/components/dashboard/AufgabenListe";
import { useAuth } from "@/lib/auth-context";
import { kurse, kalenderEvents } from "@/lib/mock-data";
import { formatTime } from "@/lib/utils";
import { Calendar as CalIcon, BookOpen, ListTodo, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();

  useEffect(() => {
    document.title = "Dashboard · Vision";
  }, []);

  const heute = new Date();
  const heuteEvents = kalenderEvents
    .filter(
      (e) =>
        e.datum.getDate() === heute.getDate() &&
        e.datum.getMonth() === heute.getMonth() &&
        e.datum.getFullYear() === heute.getFullYear(),
    )
    .sort((a, b) => a.datum.getTime() - b.datum.getTime());

  const ø = Math.round(
    kurse.reduce((s, k) => s + k.fortschritt, 0) / kurse.length,
  );

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 11) return "Guten Morgen";
    if (h < 18) return "Hallo";
    return "Guten Abend";
  })();

  return (
    <Shell>
      <div className="px-8 py-6 max-w-[1400px] mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">
            {greeting}, {user?.name?.split(" ")[0]}
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Hier ist dein Überblick für heute, {new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={BookOpen} label="Aktive Kurse" value={kurse.length} accent="#4F46E5" />
          <StatCard icon={ListTodo} label="Offene Aufgaben" value={3} accent="#F59E0B" />
          <StatCard icon={CalIcon} label="Termine heute" value={heuteEvents.length} accent="#10B981" />
          <StatCard icon={TrendingUp} label="Ø Fortschritt" value={`${ø}%`} accent="#8B5CF6" />
        </div>

        {/* Timeline */}
        <section className="mb-8">
          <Timeline />
        </section>

        {/* Hauptbereich: Kurse + Aufgaben */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                Meine Kurse
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {kurse.slice(0, 4).map((k) => (
                <KursCard key={k.id} kurs={k} />
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <AufgabenListe limit={5} />

            <div className="rounded-xl border border-border bg-white">
              <div className="px-5 py-4 border-b border-border">
                <h3 className="text-base font-semibold text-text-primary">Heute</h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  {heuteEvents.length} Termine
                </p>
              </div>
              <ul className="divide-y divide-border">
                {heuteEvents.length === 0 && (
                  <li className="px-5 py-6 text-sm text-text-secondary text-center">
                    Keine Termine heute.
                  </li>
                )}
                {heuteEvents.map((e) => (
                  <li
                    key={e.id}
                    className="px-5 py-3 flex items-center gap-3"
                  >
                    <div className="text-xs font-medium text-text-secondary w-12">
                      {formatTime(e.datum)}
                    </div>
                    <div
                      className="h-8 w-1 rounded-full"
                      style={{
                        backgroundColor:
                          e.typ === "vorlesung"
                            ? "#4F46E5"
                            : e.typ === "deadline"
                            ? "#F59E0B"
                            : e.typ === "zoom"
                            ? "#10B981"
                            : "#94A3B8",
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-text-primary truncate">
                        {e.titel}
                      </div>
                      {e.ort && (
                        <div className="text-xs text-text-secondary truncate">{e.ort}</div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </Shell>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof BookOpen;
  label: string;
  value: string | number;
  accent: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-white p-4 flex items-center gap-3">
      <div
        className="h-10 w-10 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${accent}15`, color: accent }}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs text-text-secondary">{label}</div>
        <div className="text-xl font-bold text-text-primary leading-tight">{value}</div>
      </div>
    </div>
  );
}
