"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/layout/Shell";
import { kurse } from "@/lib/mock-data";
import { KursIcon } from "@/components/ui/KursIcon";
import { Progress } from "@/components/ui/Progress";
import { Search, ChevronRight, Filter } from "lucide-react";

type SortBy = "aktualität" | "name" | "fortschritt";

export default function KursePage() {
  const [query, setQuery] = useState("");
  const [semester, setSemester] = useState<string>("alle");
  const [dozent, setDozent] = useState<string>("alle");
  const [sortBy, setSortBy] = useState<SortBy>("aktualität");

  useEffect(() => {
    document.title = "Kurse · Vision";
  }, []);

  const semesters = useMemo(
    () => Array.from(new Set(kurse.map((k) => k.semester))),
    [],
  );
  const dozenten = useMemo(
    () => Array.from(new Set(kurse.map((k) => k.dozent))),
    [],
  );

  const gefiltert = useMemo(() => {
    let result = kurse.filter((k) => {
      if (
        query &&
        !k.name.toLowerCase().includes(query.toLowerCase()) &&
        !k.dozent.toLowerCase().includes(query.toLowerCase())
      )
        return false;
      if (semester !== "alle" && k.semester !== semester) return false;
      if (dozent !== "alle" && k.dozent !== dozent) return false;
      return true;
    });

    if (sortBy === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "fortschritt") {
      result = [...result].sort((a, b) => b.fortschritt - a.fortschritt);
    } else {
      result = [...result].sort(
        (a, b) => b.letzterZugriff.getTime() - a.letzterZugriff.getTime(),
      );
    }
    return result;
  }, [query, semester, dozent, sortBy]);

  return (
    <Shell>
      <div className="px-8 py-6 max-w-[1400px] mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Kurse</h1>
          <p className="text-sm text-text-secondary mt-1">
            Alle deine belegten Kurse — durchsuch- und filterbar.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kurs oder Dozent suchen…"
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-border bg-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          <div className="flex gap-2 items-center">
            <Filter className="h-4 w-4 text-text-secondary md:hidden" />
            <SelectField value={semester} onChange={setSemester} label="Semester">
              <option value="alle">Alle Semester</option>
              {semesters.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </SelectField>
            <SelectField value={dozent} onChange={setDozent} label="Dozent">
              <option value="alle">Alle Dozenten</option>
              {dozenten.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </SelectField>
            <SelectField value={sortBy} onChange={(v) => setSortBy(v as SortBy)} label="Sortieren">
              <option value="aktualität">Aktualität</option>
              <option value="name">Alphabetisch</option>
              <option value="fortschritt">Fortschritt</option>
            </SelectField>
          </div>
        </div>

        {/* Grid */}
        {gefiltert.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-white p-12 text-center">
            <p className="text-text-secondary">Keine Kurse gefunden.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {gefiltert.map((k) => (
              <Link
                key={k.id}
                href={`/kurse/${k.id}`}
                className="group rounded-xl border border-border bg-white overflow-hidden hover:shadow-card-hover hover:border-primary/30 transition-all"
              >
                <div className="h-2" style={{ backgroundColor: k.farbe }} />
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <KursIcon name={k.icon} color={k.farbe} size="lg" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-semibold text-text-primary leading-tight">
                          {k.name}
                        </h3>
                        <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-primary transition-colors flex-shrink-0" />
                      </div>
                      <p className="text-xs text-text-secondary mt-1">
                        {k.semester} · {k.dozent}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-text-secondary line-clamp-2 mb-4">
                    {k.beschreibung}
                  </p>
                  <div>
                    <div className="flex justify-between items-center mb-1.5 text-xs">
                      <span className="text-text-secondary">Fortschritt</span>
                      <span className="font-semibold text-text-primary">
                        {k.fortschritt}%
                      </span>
                    </div>
                    <Progress value={k.fortschritt} color={k.farbe} />
                  </div>
                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-text-secondary">
                    <span>{k.ects} ECTS</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Shell>
  );
}

function SelectField({
  value,
  onChange,
  label,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
      className="h-10 px-3 rounded-lg border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
    >
      {children}
    </select>
  );
}
