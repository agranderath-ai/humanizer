"use client";

import * as React from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarClock, Megaphone } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { MaterialListe } from "@/components/kurse/material-liste";
import {
  ankuendigungenByKurs,
  aufgabenByKurs,
  kursById,
  materialienByKurs,
  type AufgabenStatus,
} from "@/lib/mock-data";
import { formatDate, formatDateTime } from "@/lib/utils";

const statusLabel: Record<AufgabenStatus, string> = {
  offen: "Offen",
  ueberfaellig: "Überfällig",
  abgegeben: "Abgegeben",
};
const statusVariant: Record<AufgabenStatus, "warning" | "error" | "success"> = {
  offen: "warning",
  ueberfaellig: "error",
  abgegeben: "success",
};

export default function KursDetailPage() {
  const params = useParams<{ id: string }>();
  const kurs = kursById(params.id);

  React.useEffect(() => {
    if (kurs) document.title = `${kurs.name} – Vision`;
  }, [kurs]);

  if (!kurs) {
    notFound();
  }

  const materialien = materialienByKurs(kurs.id);
  const aufgaben = aufgabenByKurs(kurs.id);
  const ankuendigungen = ankuendigungenByKurs(kurs.id);

  return (
    <div className="px-6 lg:px-8 py-8 max-w-[1400px] mx-auto w-full">
      <Link
        href="/kurse"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Zurück zu allen Kursen
      </Link>

      <Card className="overflow-hidden mb-6">
        <div
          className="h-32 px-8 flex items-end pb-6 text-white relative"
          style={{ backgroundColor: kurs.farbe }}
        >
          <div className="absolute top-5 right-6 text-xs font-medium uppercase tracking-wider bg-white/15 backdrop-blur px-2.5 py-1 rounded">
            {kurs.semester}
          </div>
          <div className="text-2xl font-bold tracking-wide">{kurs.icon}</div>
        </div>
        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              {kurs.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {kurs.dozent} · {kurs.semester}
            </p>
            <p className="mt-4 text-sm text-foreground/90 leading-relaxed">
              {kurs.beschreibung}
            </p>
          </div>
          <div className="space-y-3">
            <div className="rounded-lg bg-muted/60 p-4">
              <p className="text-xs font-medium text-muted-foreground">
                Dein Fortschritt
              </p>
              <p className="text-2xl font-semibold mt-1">
                {kurs.fortschritt}%
              </p>
              <Progress value={kurs.fortschritt} className="mt-3" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Stat label="Materialien" value={materialien.length} />
              <Stat label="Aufgaben" value={aufgaben.length} />
              <Stat label="Posts" value={ankuendigungen.length} />
            </div>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="materialien">
        <TabsList>
          <TabsTrigger value="materialien">
            Materialien ({materialien.length})
          </TabsTrigger>
          <TabsTrigger value="aufgaben">
            Aufgaben ({aufgaben.length})
          </TabsTrigger>
          <TabsTrigger value="ankuendigungen">
            Ankündigungen ({ankuendigungen.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="materialien">
          <MaterialListe materialien={materialien} />
        </TabsContent>

        <TabsContent value="aufgaben">
          {aufgaben.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Aktuell keine Aufgaben in diesem Kurs.
            </div>
          ) : (
            <ul className="divide-y divide-border rounded-lg border border-border bg-card overflow-hidden">
              {aufgaben.map((a) => (
                <li
                  key={a.id}
                  className="flex items-start gap-4 px-5 py-4 hover:bg-muted/40 transition-colors"
                >
                  <div className="mt-0.5 h-10 w-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <CalendarClock className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {a.titel}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Fällig: {formatDateTime(a.faelligAm)}
                    </p>
                    <p className="mt-2 text-sm text-foreground/80">
                      {a.beschreibung}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant={statusVariant[a.status]}>
                      {statusLabel[a.status]}
                    </Badge>
                    {a.status !== "abgegeben" && (
                      <Button size="sm" variant="outline">
                        Abgeben
                      </Button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="ankuendigungen">
          {ankuendigungen.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Bislang keine Ankündigungen.
            </div>
          ) : (
            <div className="space-y-3">
              {ankuendigungen.map((post) => (
                <Card key={post.id} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                      <Megaphone className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm font-semibold">{post.titel}</h3>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(post.datum)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {post.autor}
                      </p>
                      <p className="mt-3 text-sm text-foreground/90 leading-relaxed">
                        {post.text}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-border bg-card p-3 text-center">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold mt-0.5">{value}</p>
    </div>
  );
}
