"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { KursCard } from "@/components/dashboard/kurs-card";
import { kurse } from "@/lib/mock-data";

type Sort = "aktualitaet" | "alphabetisch";

export default function KursePage() {
  const [suche, setSuche] = React.useState("");
  const [semester, setSemester] = React.useState<string>("alle");
  const [dozent, setDozent] = React.useState<string>("alle");
  const [sortierung, setSortierung] = React.useState<Sort>("aktualitaet");

  React.useEffect(() => {
    document.title = "Kurse – Vision";
  }, []);

  const semesterListe = Array.from(new Set(kurse.map((k) => k.semester)));
  const dozentenListe = Array.from(new Set(kurse.map((k) => k.dozent)));

  const gefiltert = kurse
    .filter((k) =>
      suche
        ? k.name.toLowerCase().includes(suche.toLowerCase()) ||
          k.dozent.toLowerCase().includes(suche.toLowerCase())
        : true
    )
    .filter((k) => (semester === "alle" ? true : k.semester === semester))
    .filter((k) => (dozent === "alle" ? true : k.dozent === dozent))
    .sort((a, b) => {
      if (sortierung === "alphabetisch") return a.name.localeCompare(b.name);
      return (
        new Date(b.letzterZugriff).getTime() -
        new Date(a.letzterZugriff).getTime()
      );
    });

  return (
    <div className="px-6 lg:px-8 py-8 max-w-[1400px] mx-auto w-full">
      <PageHeader
        title="Kurse"
        description="Alle deine belegten Kurse im aktuellen Semester."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6">
        <div className="md:col-span-5 relative">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Kurs oder Dozent suchen ..."
            value={suche}
            onChange={(e) => setSuche(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="md:col-span-3">
          <Select value={semester} onValueChange={setSemester}>
            <SelectTrigger>
              <SelectValue placeholder="Semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="alle">Alle Semester</SelectItem>
              {semesterListe.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-2">
          <Select value={dozent} onValueChange={setDozent}>
            <SelectTrigger>
              <SelectValue placeholder="Dozent" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="alle">Alle Dozenten</SelectItem>
              {dozentenListe.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-2">
          <Select
            value={sortierung}
            onValueChange={(v) => setSortierung(v as Sort)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Sortierung" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="aktualitaet">Nach Aktualität</SelectItem>
              <SelectItem value="alphabetisch">Alphabetisch</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {gefiltert.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          Keine Kurse gefunden. Filter zurücksetzen oder Suche anpassen.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {gefiltert.map((k) => (
            <KursCard key={k.id} kurs={k} />
          ))}
        </div>
      )}
    </div>
  );
}
