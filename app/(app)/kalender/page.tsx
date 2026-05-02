"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Plus, MapPin, Clock } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  events as initialEvents,
  type EventTyp,
  type KalenderEvent,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const wochentage = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const monatNamen = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

const eventFarbe: Record<EventTyp, string> = {
  vorlesung: "bg-blue-500 text-white",
  abgabe: "bg-amber-500 text-white",
  zoom: "bg-emerald-500 text-white",
  privat: "bg-slate-400 text-white",
};

const eventBadgeBg: Record<EventTyp, string> = {
  vorlesung: "bg-blue-100 text-blue-700 border-blue-200",
  abgabe: "bg-amber-100 text-amber-800 border-amber-200",
  zoom: "bg-emerald-100 text-emerald-700 border-emerald-200",
  privat: "bg-slate-100 text-slate-700 border-slate-200",
};

const eventLabels: Record<EventTyp, string> = {
  vorlesung: "Vorlesung",
  abgabe: "Abgabe",
  zoom: "Zoom-Call",
  privat: "Privat",
};

function isoForDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function buildMonthGrid(jahr: number, monat: number): Date[] {
  // Montag-basiert
  const erster = new Date(jahr, monat, 1);
  const offset = (erster.getDay() + 6) % 7; // Mo=0
  const gridStart = new Date(jahr, monat, 1 - offset);
  const cells: Date[] = [];
  for (let i = 0; i < 42; i++) {
    cells.push(
      new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i)
    );
  }
  return cells;
}

export default function KalenderPage() {
  const heute = React.useMemo(() => new Date(), []);
  const [jahr, setJahr] = React.useState(heute.getFullYear());
  const [monat, setMonat] = React.useState(heute.getMonth());
  const [events, setEvents] = React.useState<KalenderEvent[]>(initialEvents);
  const [ausgewaehlt, setAusgewaehlt] = React.useState<string>(
    isoForDate(heute)
  );
  const [dialogOffen, setDialogOffen] = React.useState(false);

  React.useEffect(() => {
    document.title = "Kalender – Vision";
  }, []);

  const grid = buildMonthGrid(jahr, monat);

  function vor() {
    const m = monat - 1;
    if (m < 0) {
      setMonat(11);
      setJahr((j) => j - 1);
    } else {
      setMonat(m);
    }
  }
  function zurueck() {
    const m = monat + 1;
    if (m > 11) {
      setMonat(0);
      setJahr((j) => j + 1);
    } else {
      setMonat(m);
    }
  }
  function gotoHeute() {
    setJahr(heute.getFullYear());
    setMonat(heute.getMonth());
    setAusgewaehlt(isoForDate(heute));
  }

  const eventsAmTag = (iso: string) => events.filter((e) => e.datum === iso);
  const ausgewaehlteEvents = eventsAmTag(ausgewaehlt).sort((a, b) =>
    a.startZeit.localeCompare(b.startZeit)
  );

  function eventHinzufuegen(e: KalenderEvent) {
    setEvents((prev) => [...prev, e]);
  }

  return (
    <div className="px-6 lg:px-8 py-8 max-w-[1400px] mx-auto w-full">
      <PageHeader
        title="Kalender"
        description="Vorlesungen, Abgaben und persönliche Termine im Überblick."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={gotoHeute}>
              Heute
            </Button>
            <Dialog open={dialogOffen} onOpenChange={setDialogOffen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4" />
                  Termin hinzufügen
                </Button>
              </DialogTrigger>
              <NeuerTerminDialog
                vorausgewaehltesDatum={ausgewaehlt}
                onSubmit={(neu) => {
                  eventHinzufuegen(neu);
                  setAusgewaehlt(neu.datum);
                  setDialogOffen(false);
                }}
              />
            </Dialog>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        <Card className="p-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                {monatNamen[monat]} {jahr}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Monatsansicht
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" onClick={vor}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={zurueck}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-border bg-muted/30">
            {wochentage.map((w) => (
              <div
                key={w}
                className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-center"
              >
                {w}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 grid-rows-6">
            {grid.map((d, i) => {
              const iso = isoForDate(d);
              const tagEvents = eventsAmTag(iso);
              const istAktuellerMonat = d.getMonth() === monat;
              const istHeute = isoForDate(heute) === iso;
              const istAusgewaehlt = ausgewaehlt === iso;
              return (
                <button
                  type="button"
                  key={i}
                  onClick={() => setAusgewaehlt(iso)}
                  className={cn(
                    "min-h-[96px] border-r border-b border-border p-2 text-left flex flex-col gap-1 transition-colors",
                    !istAktuellerMonat && "bg-muted/30",
                    istAusgewaehlt && "bg-primary/5",
                    "hover:bg-muted/40"
                  )}
                >
                  <span
                    className={cn(
                      "text-xs font-medium inline-flex h-6 w-6 items-center justify-center rounded-full",
                      istHeute && "bg-primary text-primary-foreground",
                      !istAktuellerMonat && "text-muted-foreground",
                      istAktuellerMonat && !istHeute && "text-foreground"
                    )}
                  >
                    {d.getDate()}
                  </span>
                  <div className="space-y-1">
                    {tagEvents.slice(0, 3).map((e) => (
                      <div
                        key={e.id}
                        className={cn(
                          "text-[10px] font-medium px-1.5 py-0.5 rounded truncate",
                          eventFarbe[e.typ]
                        )}
                        title={e.titel}
                      >
                        {e.startZeit !== "00:00" && (
                          <span className="opacity-90 mr-1">
                            {e.startZeit}
                          </span>
                        )}
                        {e.titel}
                      </div>
                    ))}
                    {tagEvents.length > 3 && (
                      <div className="text-[10px] text-muted-foreground px-1.5">
                        +{tagEvents.length - 3} weitere
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="px-5 py-3 border-t border-border flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <Legende color="bg-blue-500" label="Vorlesung" />
            <Legende color="bg-amber-500" label="Abgabe" />
            <Legende color="bg-emerald-500" label="Zoom-Call" />
            <Legende color="bg-slate-400" label="Privat" />
          </div>
        </Card>

        <aside className="space-y-3">
          <Card className="p-5">
            <h3 className="text-sm font-semibold">
              {new Date(ausgewaehlt).toLocaleDateString("de-DE", {
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {ausgewaehlteEvents.length === 0
                ? "Keine Termine an diesem Tag."
                : `${ausgewaehlteEvents.length} Termin${ausgewaehlteEvents.length === 1 ? "" : "e"}`}
            </p>
          </Card>

          {ausgewaehlteEvents.length === 0 ? (
            <Card className="p-8 text-center text-sm text-muted-foreground border-dashed">
              <p>Hier ist heute frei.</p>
              <Button
                size="sm"
                variant="outline"
                className="mt-4"
                onClick={() => setDialogOffen(true)}
              >
                <Plus className="h-3.5 w-3.5" />
                Termin anlegen
              </Button>
            </Card>
          ) : (
            <div className="space-y-2">
              {ausgewaehlteEvents.map((e) => (
                <Card key={e.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "h-9 w-9 rounded-md flex items-center justify-center text-xs font-semibold border",
                        eventBadgeBg[e.typ]
                      )}
                    >
                      {eventLabels[e.typ].slice(0, 1)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold">{e.titel}</p>
                        <span
                          className={cn(
                            "text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full border",
                            eventBadgeBg[e.typ]
                          )}
                        >
                          {eventLabels[e.typ]}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1.5 inline-flex items-center gap-1.5">
                        <Clock className="h-3 w-3" />
                        {e.startZeit}
                        {e.endZeit && e.endZeit !== e.startZeit
                          ? ` – ${e.endZeit}`
                          : ""}
                      </p>
                      {e.ort && (
                        <p className="text-xs text-muted-foreground mt-1 inline-flex items-center gap-1.5">
                          <MapPin className="h-3 w-3" />
                          {e.ort}
                        </p>
                      )}
                      {e.beschreibung && (
                        <p className="text-xs text-foreground/80 mt-2">
                          {e.beschreibung}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function Legende({ color, label }: { color: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 text-muted-foreground">
      <span className={cn("h-2.5 w-2.5 rounded-sm", color)} />
      <span>{label}</span>
    </div>
  );
}

function NeuerTerminDialog({
  vorausgewaehltesDatum,
  onSubmit,
}: {
  vorausgewaehltesDatum: string;
  onSubmit: (e: KalenderEvent) => void;
}) {
  const [titel, setTitel] = React.useState("");
  const [datum, setDatum] = React.useState(vorausgewaehltesDatum);
  const [startZeit, setStartZeit] = React.useState("10:00");
  const [endZeit, setEndZeit] = React.useState("11:00");
  const [typ, setTyp] = React.useState<EventTyp>("privat");
  const [ort, setOrt] = React.useState("");
  const [beschreibung, setBeschreibung] = React.useState("");

  React.useEffect(() => {
    setDatum(vorausgewaehltesDatum);
  }, [vorausgewaehltesDatum]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!titel.trim()) return;
    onSubmit({
      id: `local-${Date.now()}`,
      titel: titel.trim(),
      datum,
      startZeit,
      endZeit,
      typ,
      ort: ort.trim() || undefined,
      beschreibung: beschreibung.trim() || undefined,
    });
    setTitel("");
    setOrt("");
    setBeschreibung("");
  }

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Neuer Termin</DialogTitle>
        <DialogDescription>
          Lege einen Termin im Kalender an.
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="t-titel">Titel</Label>
          <Input
            id="t-titel"
            value={titel}
            onChange={(e) => setTitel(e.target.value)}
            placeholder="z.B. Lerngruppe Statistik"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="t-datum">Datum</Label>
            <Input
              id="t-datum"
              type="date"
              value={datum}
              onChange={(e) => setDatum(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="t-typ">Typ</Label>
            <Select value={typ} onValueChange={(v) => setTyp(v as EventTyp)}>
              <SelectTrigger id="t-typ">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vorlesung">Vorlesung</SelectItem>
                <SelectItem value="abgabe">Abgabe-Deadline</SelectItem>
                <SelectItem value="zoom">Zoom-Call</SelectItem>
                <SelectItem value="privat">Privater Termin</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="t-start">Beginn</Label>
            <Input
              id="t-start"
              type="time"
              value={startZeit}
              onChange={(e) => setStartZeit(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="t-end">Ende</Label>
            <Input
              id="t-end"
              type="time"
              value={endZeit}
              onChange={(e) => setEndZeit(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="t-ort">Ort (optional)</Label>
          <Input
            id="t-ort"
            value={ort}
            onChange={(e) => setOrt(e.target.value)}
            placeholder="z.B. Bibliothek"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="t-beschr">Beschreibung (optional)</Label>
          <Textarea
            id="t-beschr"
            value={beschreibung}
            onChange={(e) => setBeschreibung(e.target.value)}
            placeholder="Notizen zum Termin"
          />
        </div>
        <DialogFooter>
          <Button type="submit" className="w-full sm:w-auto">
            Termin speichern
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
