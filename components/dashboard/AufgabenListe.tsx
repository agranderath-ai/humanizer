import Link from "next/link";
import { aufgaben, getKurs } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import { Calendar, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { formatDateTime } from "@/lib/utils";

const statusConfig = {
  offen: { label: "Offen", variant: "warning" as const, icon: Clock },
  überfällig: { label: "Überfällig", variant: "error" as const, icon: AlertCircle },
  abgegeben: { label: "Abgegeben", variant: "success" as const, icon: CheckCircle2 },
};

export function AufgabenListe({ limit }: { limit?: number }) {
  const sortierung = { überfällig: 0, offen: 1, abgegeben: 2 };
  const sortiert = [...aufgaben].sort((a, b) => {
    const sd = sortierung[a.status] - sortierung[b.status];
    if (sd !== 0) return sd;
    return a.abgabe.getTime() - b.abgabe.getTime();
  });
  const liste = limit ? sortiert.slice(0, limit) : sortiert;

  return (
    <div className="rounded-xl border border-border bg-white">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <h3 className="text-base font-semibold text-text-primary">
          Aufgaben & Deadlines
        </h3>
        <span className="text-xs text-text-secondary">
          {aufgaben.filter((a) => a.status !== "abgegeben").length} offen
        </span>
      </div>
      <ul className="divide-y divide-border">
        {liste.map((a) => {
          const kurs = getKurs(a.kursId);
          const cfg = statusConfig[a.status];
          const Icon = cfg.icon;
          return (
            <li key={a.id}>
              <Link
                href={`/kurse/${a.kursId}`}
                className="flex items-start gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors"
              >
                <div
                  className="h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: `${kurs?.farbe}15`, color: kurs?.farbe }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-medium text-text-primary truncate">
                      {a.titel}
                    </div>
                    <Badge variant={cfg.variant} className="flex-shrink-0">
                      {cfg.label}
                    </Badge>
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-text-secondary">
                    <span className="truncate">{kurs?.name}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDateTime(a.abgabe)}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
