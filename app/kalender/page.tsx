"use client";

import { useEffect, useMemo, useState } from "react";
import { Shell } from "@/components/layout/Shell";
import {
  kalenderEvents as initialEvents,
  KalenderEvent,
  EventTyp,
} from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight, Plus, X, MapPin, Clock } from "lucide-react";
import { cn, formatTime } from "@/lib/utils";

const monatsnamen = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];
const wochentage = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

const typConfig: Record<EventTyp, { label: string; bg: string; text: string; dot: string }> = {
  vorlesung: { label: "Vorlesung", bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500" },
  deadline: { label: "Deadline", bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  zoom: { label: "Zoom-Call", bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  privat: { label: "Privat", bg: "bg-slate-100", text: "text-slate-700", dot: "bg-slate-400" },
};

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function KalenderPage() {
  const [cursor, setCursor] = useState(() => new Date());
  const [selected, setSelected] = useState<Date>(new Date());
  const [events, setEvents] = useState<KalenderEvent[]>(initialEvents);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    document.title = "Kalender · Vision";
  }, []);

  const monat = cursor.getMonth();
  const jahr = cursor.getFullYear();

  const days = useMemo(() => {
    const first = new Date(jahr, monat, 1);
    const last = new Date(jahr, monat + 1, 0);
    // Mo=0
    const startOffset = (first.getDay() + 6) % 7;
    const total = startOffset + last.getDate();
    const rows = Math.ceil(total / 7);
    const cells: { date: Date; current: boolean }[] = [];
    for (let i = 0; i < rows * 7; i++) {
      const dayNum = i - startOffset + 1;
      const d = new Date(jahr, monat, dayNum);
      cells.push({ date: d, current: d.getMonth() === monat });
    }
    return cells;
  }, [monat, jahr]);

  const eventsAmTag = (date: Date) =>
    events
      .filter((e) => sameDay(e.datum, date))
      .sort((a, b) => a.datum.getTime() - b.datum.getTime());

  const tagesEvents = eventsAmTag(selected);
  const heute = new Date();

  const prevMonth = () => setCursor(new Date(jahr, monat - 1, 1));
  const nextMonth = () => setCursor(new Date(jahr, monat + 1, 1));
  const goToday = () => {
    const t = new Date();
    setCursor(new Date(t.getFullYear(), t.getMonth(), 1));
    setSelected(t);
  };

  const handleAddEvent = (newEvent: Omit<KalenderEvent, "id">) => {
    setEvents((prev) => [
      ...prev,
      { ...newEvent, id: `e-${Date.now()}` },
    ]);
    setShowModal(false);
  };

  return (
    <Shell>
      <div className="px-8 py-6 max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-text-primary tracking-tight">
              Kalender
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Alle Vorlesungen, Deadlines und Termine im Überblick.
            </p>
          </div>
          <Button onClick={() => setShowModal(true)}>
            <Plus className="h-4 w-4" />
            Termin hinzufügen
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
          {/* Kalender */}
          <div className="rounded-xl border border-border bg-white overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <button
                  onClick={prevMonth}
                  className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors"
                  aria-label="Voriger Monat"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={nextMonth}
                  className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors"
                  aria-label="Nächster Monat"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <h2 className="ml-2 text-base font-semibold text-text-primary">
                  {monatsnamen[monat]} {jahr}
                </h2>
              </div>
              <Button variant="outline" size="sm" onClick={goToday}>
                Heute
              </Button>
            </div>

            {/* Wochentage */}
            <div className="grid grid-cols-7 border-b border-border">
              {wochentage.map((w) => (
                <div
                  key={w}
                  className="px-2 py-2 text-center text-xs font-semibold text-text-secondary uppercase tracking-wider"
                >
                  {w}
                </div>
              ))}
            </div>

            {/* Zellen */}
            <div className="grid grid-cols-7">
              {days.map(({ date, current }, i) => {
                const dayEvents = eventsAmTag(date);
                const isToday = sameDay(date, heute);
                const isSelected = sameDay(date, selected);
                return (
                  <button
                    key={i}
                    onClick={() => setSelected(date)}
                    className={cn(
                      "min-h-[96px] p-1.5 border-r border-b border-border text-left transition-colors hover:bg-slate-50",
                      !current && "bg-slate-50/50",
                      isSelected && "bg-primary/5",
                      (i + 1) % 7 === 0 && "border-r-0",
                    )}
                  >
                    <div className="flex justify-end">
                      <span
                        className={cn(
                          "inline-flex items-center justify-center text-xs h-6 w-6 rounded-full",
                          isToday
                            ? "bg-primary text-white font-semibold"
                            : current
                            ? "text-text-primary"
                            : "text-slate-400",
                          isSelected && !isToday && "bg-primary/10 text-primary font-semibold",
                        )}
                      >
                        {date.getDate()}
                      </span>
                    </div>
                    <div className="mt-1 space-y-0.5">
                      {dayEvents.slice(0, 3).map((e) => {
                        const cfg = typConfig[e.typ];
                        return (
                          <div
                            key={e.id}
                            className={cn(
                              "text-[10px] truncate px-1.5 py-0.5 rounded font-medium",
                              cfg.bg,
                              cfg.text,
                            )}
                          >
                            {formatTime(e.datum)} {e.titel}
                          </div>
                        );
                      })}
                      {dayEvents.length > 3 && (
                        <div className="text-[10px] text-text-secondary px-1.5">
                          +{dayEvents.length - 3} weitere
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tages-Sidebar */}
          <aside className="rounded-xl border border-border bg-white">
            <div className="px-5 py-4 border-b border-border">
              <div className="text-xs text-text-secondary uppercase tracking-wider">
                {selected.toLocaleDateString("de-DE", { weekday: "long" })}
              </div>
              <div className="text-2xl font-bold text-text-primary">
                {selected.getDate()}. {monatsnamen[selected.getMonth()]}
              </div>
              <div className="text-xs text-text-secondary mt-1">
                {tagesEvents.length} Termine
              </div>
            </div>
            <div className="p-3">
              {tagesEvents.length === 0 ? (
                <div className="px-3 py-8 text-center text-sm text-text-secondary">
                  Keine Termine an diesem Tag.
                </div>
              ) : (
                <ul className="space-y-2">
                  {tagesEvents.map((e) => {
                    const cfg = typConfig[e.typ];
                    return (
                      <li
                        key={e.id}
                        className="rounded-lg border border-border p-3 hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-start gap-2.5">
                          <div className={cn("mt-1.5 h-2 w-2 rounded-full flex-shrink-0", cfg.dot)} />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-text-primary">
                              {e.titel}
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-xs text-text-secondary">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatTime(e.datum)}
                                {e.endDatum ? `–${formatTime(e.endDatum)}` : ""}
                              </span>
                              {e.ort && (
                                <span className="flex items-center gap-1 truncate">
                                  <MapPin className="h-3 w-3" />
                                  {e.ort}
                                </span>
                              )}
                            </div>
                            <span
                              className={cn(
                                "inline-block mt-2 text-[10px] font-medium px-1.5 py-0.5 rounded",
                                cfg.bg,
                                cfg.text,
                              )}
                            >
                              {cfg.label}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            {/* Legende */}
            <div className="px-5 py-4 border-t border-border">
              <div className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                Legende
              </div>
              <div className="space-y-1.5">
                {(Object.keys(typConfig) as EventTyp[]).map((t) => (
                  <div key={t} className="flex items-center gap-2 text-xs text-text-primary">
                    <span className={cn("h-2.5 w-2.5 rounded-full", typConfig[t].dot)} />
                    {typConfig[t].label}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {showModal && (
        <EventModal
          defaultDate={selected}
          onClose={() => setShowModal(false)}
          onSave={handleAddEvent}
        />
      )}
    </Shell>
  );
}

function EventModal({
  defaultDate,
  onClose,
  onSave,
}: {
  defaultDate: Date;
  onClose: () => void;
  onSave: (e: Omit<KalenderEvent, "id">) => void;
}) {
  const [titel, setTitel] = useState("");
  const [typ, setTyp] = useState<EventTyp>("privat");
  const [datum, setDatum] = useState(() => {
    const d = defaultDate;
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });
  const [zeit, setZeit] = useState("12:00");
  const [ort, setOrt] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titel.trim()) return;
    const [y, m, d] = datum.split("-").map(Number);
    const [h, min] = zeit.split(":").map(Number);
    onSave({
      titel: titel.trim(),
      datum: new Date(y, m - 1, d, h, min),
      typ,
      ort: ort || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="text-base font-semibold text-text-primary">Neuer Termin</h3>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg flex items-center justify-center text-text-secondary hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <form onSubmit={submit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Titel
            </label>
            <input
              autoFocus
              value={titel}
              onChange={(e) => setTitel(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              placeholder="z.B. Lerngruppe Statistik"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">
                Datum
              </label>
              <input
                type="date"
                value={datum}
                onChange={(e) => setDatum(e.target.value)}
                className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">
                Uhrzeit
              </label>
              <input
                type="time"
                value={zeit}
                onChange={(e) => setZeit(e.target.value)}
                className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Typ
            </label>
            <select
              value={typ}
              onChange={(e) => setTyp(e.target.value as EventTyp)}
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              <option value="vorlesung">Vorlesung</option>
              <option value="deadline">Deadline</option>
              <option value="zoom">Zoom-Call</option>
              <option value="privat">Privat</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1.5">
              Ort (optional)
            </label>
            <input
              value={ort}
              onChange={(e) => setOrt(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              placeholder="z.B. Hörsaal H1"
            />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Abbrechen
            </Button>
            <Button type="submit">Hinzufügen</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
