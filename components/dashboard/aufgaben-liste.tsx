import Link from "next/link";
import { CalendarClock, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { aufgaben, type Aufgabe, type AufgabenStatus } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";

const statusReihenfolge: Record<AufgabenStatus, number> = {
  ueberfaellig: 0,
  offen: 1,
  abgegeben: 2,
};

const statusLabel: Record<AufgabenStatus, string> = {
  offen: "Offen",
  ueberfaellig: "Überfällig",
  abgegeben: "Abgegeben",
};

const statusVariant: Record<
  AufgabenStatus,
  "warning" | "error" | "success"
> = {
  offen: "warning",
  ueberfaellig: "error",
  abgegeben: "success",
};

export function AufgabenListe({ limit }: { limit?: number }) {
  const sortiert = [...aufgaben].sort((a, b) => {
    const s = statusReihenfolge[a.status] - statusReihenfolge[b.status];
    if (s !== 0) return s;
    return new Date(a.faelligAm).getTime() - new Date(b.faelligAm).getTime();
  });
  const liste = limit ? sortiert.slice(0, limit) : sortiert;

  return (
    <Card className="p-0 overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Aufgaben & Deadlines
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Sortiert nach Dringlichkeit
          </p>
        </div>
        <Link
          href="/kurse"
          className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
        >
          Alle <ChevronRight className="h-3 w-3" />
        </Link>
      </div>
      <ul className="divide-y divide-border">
        {liste.map((a) => (
          <AufgabeRow key={a.id} aufgabe={a} />
        ))}
      </ul>
    </Card>
  );
}

function AufgabeRow({ aufgabe }: { aufgabe: Aufgabe }) {
  return (
    <li>
      <Link
        href={`/kurse/${aufgabe.kursId}`}
        className="flex items-start gap-3 px-5 py-3.5 hover:bg-muted/40 transition-colors"
      >
        <div className="mt-0.5 h-8 w-8 rounded-md bg-muted flex items-center justify-center shrink-0">
          <CalendarClock className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground line-clamp-1">
            {aufgabe.titel}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {aufgabe.kursName} · {formatDateTime(aufgabe.faelligAm)}
          </p>
        </div>
        <Badge variant={statusVariant[aufgabe.status]}>
          {statusLabel[aufgabe.status]}
        </Badge>
      </Link>
    </li>
  );
}
