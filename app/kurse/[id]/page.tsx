"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Shell } from "@/components/layout/Shell";
import {
  getKurs,
  getMaterialienByKurs,
  getAufgabenByKurs,
  getAnkündigungenByKurs,
  Material,
} from "@/lib/mock-data";
import { KursIcon } from "@/components/ui/KursIcon";
import { Progress } from "@/components/ui/Progress";
import { Badge } from "@/components/ui/Badge";
import {
  ChevronLeft,
  Download,
  FileText,
  Video,
  FileArchive,
  Link as LinkIcon,
  Calendar,
  Megaphone,
  AlertCircle,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { formatDate, formatDateTime, formatRelative } from "@/lib/utils";

type Tab = "materialien" | "aufgaben" | "ankündigungen";

const typIcon = {
  pdf: FileText,
  doc: FileText,
  video: Video,
  zip: FileArchive,
  link: LinkIcon,
};

const typFarbe = {
  pdf: "#EF4444",
  doc: "#3B82F6",
  video: "#8B5CF6",
  zip: "#F59E0B",
  link: "#10B981",
};

export default function KursDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id as string;
  const kurs = getKurs(id);
  const [tab, setTab] = useState<Tab>("materialien");

  useEffect(() => {
    if (kurs) document.title = `${kurs.name} · Vision`;
  }, [kurs]);

  if (!kurs) {
    return (
      <Shell>
        <div className="p-12 text-center">
          <h1 className="text-xl font-semibold text-text-primary">Kurs nicht gefunden</h1>
          <Link
            href="/kurse"
            className="text-primary hover:underline mt-2 inline-block"
          >
            Zurück zur Übersicht
          </Link>
        </div>
      </Shell>
    );
  }

  const materialien = getMaterialienByKurs(kurs.id);
  const aufgaben = getAufgabenByKurs(kurs.id);
  const ankündigungen = getAnkündigungenByKurs(kurs.id);

  return (
    <Shell>
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div
          className="px-8 pt-6 pb-8"
          style={{
            background: `linear-gradient(135deg, ${kurs.farbe}10, ${kurs.farbe}05)`,
            borderBottom: `1px solid ${kurs.farbe}30`,
          }}
        >
          <Link
            href="/kurse"
            className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary mb-4"
          >
            <ChevronLeft className="h-4 w-4" />
            Alle Kurse
          </Link>
          <div className="flex items-start gap-5">
            <KursIcon name={kurs.icon} color={kurs.farbe} size="xl" />
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-text-primary tracking-tight">
                {kurs.name}
              </h1>
              <p className="text-sm text-text-secondary mt-1">
                {kurs.semester} · {kurs.dozent} · {kurs.ects} ECTS
              </p>
              <p className="text-sm text-text-secondary mt-3 max-w-2xl">
                {kurs.beschreibung}
              </p>
            </div>
            <div className="hidden md:block w-56">
              <div className="text-xs text-text-secondary mb-1.5">Fortschritt</div>
              <div className="text-2xl font-bold text-text-primary">
                {kurs.fortschritt}%
              </div>
              <Progress value={kurs.fortschritt} color={kurs.farbe} className="mt-2" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-8 mt-6">
          <div className="border-b border-border flex gap-1">
            <TabButton active={tab === "materialien"} onClick={() => setTab("materialien")}>
              Materialien <span className="text-text-secondary">({materialien.length})</span>
            </TabButton>
            <TabButton active={tab === "aufgaben"} onClick={() => setTab("aufgaben")}>
              Aufgaben <span className="text-text-secondary">({aufgaben.length})</span>
            </TabButton>
            <TabButton active={tab === "ankündigungen"} onClick={() => setTab("ankündigungen")}>
              Ankündigungen <span className="text-text-secondary">({ankündigungen.length})</span>
            </TabButton>
          </div>
        </div>

        {/* Tab content */}
        <div className="px-8 py-6">
          {tab === "materialien" && <MaterialienTab materialien={materialien} />}
          {tab === "aufgaben" && <AufgabenTab aufgaben={aufgaben} />}
          {tab === "ankündigungen" && <AnkündigungenTab ankündigungen={ankündigungen} />}
        </div>
      </div>
    </Shell>
  );
}

function TabButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
        active
          ? "border-primary text-primary"
          : "border-transparent text-text-secondary hover:text-text-primary"
      }`}
    >
      {children}
    </button>
  );
}

function MaterialienTab({ materialien }: { materialien: Material[] }) {
  if (materialien.length === 0) {
    return <EmptyState text="Noch keine Materialien verfügbar." />;
  }
  return (
    <div className="rounded-xl border border-border bg-white overflow-hidden">
      <div className="grid grid-cols-12 px-5 py-3 border-b border-border bg-slate-50 text-xs font-medium text-text-secondary uppercase tracking-wider">
        <div className="col-span-6">Name</div>
        <div className="col-span-2">Typ</div>
        <div className="col-span-2">Größe</div>
        <div className="col-span-2 text-right">Aktionen</div>
      </div>
      <ul className="divide-y divide-border">
        {materialien.map((m) => {
          const Icon = typIcon[m.typ];
          const farbe = typFarbe[m.typ];
          return (
            <li
              key={m.id}
              className="grid grid-cols-12 px-5 py-3 hover:bg-slate-50 items-center transition-colors"
            >
              <div className="col-span-6 flex items-center gap-3 min-w-0">
                <div
                  className="h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${farbe}15`, color: farbe }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-text-primary truncate">
                    {m.name}
                  </div>
                  <div className="text-xs text-text-secondary">
                    {formatDate(m.hochgeladen)}
                  </div>
                </div>
              </div>
              <div className="col-span-2 text-xs uppercase font-medium text-text-secondary">
                {m.typ}
              </div>
              <div className="col-span-2 text-xs text-text-secondary">{m.größe}</div>
              <div className="col-span-2 text-right">
                <button className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-sm font-medium text-primary hover:bg-primary/10 transition-colors">
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AufgabenTab({ aufgaben }: { aufgaben: ReturnType<typeof getAufgabenByKurs> }) {
  if (aufgaben.length === 0) {
    return <EmptyState text="Keine Aufgaben in diesem Kurs." />;
  }
  const offen = aufgaben.filter((a) => a.status !== "abgegeben");
  const abgegeben = aufgaben.filter((a) => a.status === "abgegeben");

  return (
    <div className="space-y-6">
      {offen.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
            Offene Aufgaben
          </h3>
          <div className="space-y-2">
            {offen.map((a) => (
              <AufgabeRow key={a.id} aufgabe={a} />
            ))}
          </div>
        </div>
      )}
      {abgegeben.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
            Abgegeben
          </h3>
          <div className="space-y-2">
            {abgegeben.map((a) => (
              <AufgabeRow key={a.id} aufgabe={a} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AufgabeRow({ aufgabe }: { aufgabe: ReturnType<typeof getAufgabenByKurs>[0] }) {
  const cfg = {
    offen: { label: "Offen", variant: "warning" as const, Icon: Clock },
    überfällig: { label: "Überfällig", variant: "error" as const, Icon: AlertCircle },
    abgegeben: { label: "Abgegeben", variant: "success" as const, Icon: CheckCircle2 },
  }[aufgabe.status];
  const Icon = cfg.Icon;

  return (
    <div className="rounded-xl border border-border bg-white p-4 flex items-start gap-4">
      <div
        className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
          aufgabe.status === "abgegeben"
            ? "bg-emerald-50 text-emerald-600"
            : aufgabe.status === "überfällig"
            ? "bg-red-50 text-red-600"
            : "bg-amber-50 text-amber-600"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-text-primary">{aufgabe.titel}</div>
            <p className="text-sm text-text-secondary mt-1">{aufgabe.beschreibung}</p>
          </div>
          <Badge variant={cfg.variant}>{cfg.label}</Badge>
        </div>
        <div className="flex items-center gap-1.5 mt-2 text-xs text-text-secondary">
          <Calendar className="h-3.5 w-3.5" />
          Abgabe: {formatDateTime(aufgabe.abgabe)}
        </div>
      </div>
    </div>
  );
}

function AnkündigungenTab({
  ankündigungen,
}: {
  ankündigungen: ReturnType<typeof getAnkündigungenByKurs>;
}) {
  if (ankündigungen.length === 0) {
    return <EmptyState text="Keine Ankündigungen." />;
  }
  return (
    <div className="space-y-3">
      {ankündigungen.map((a) => (
        <article key={a.id} className="rounded-xl border border-border bg-white p-5">
          <div className="flex items-start gap-3">
            <div className="h-9 w-9 rounded-lg bg-indigo-50 text-primary flex items-center justify-center flex-shrink-0">
              <Megaphone className="h-4.5 w-4.5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-base font-semibold text-text-primary">{a.titel}</h3>
                <span className="text-xs text-text-secondary flex-shrink-0">
                  {formatRelative(a.datum)}
                </span>
              </div>
              <div className="text-xs text-text-secondary mt-0.5">{a.autor}</div>
              <p className="text-sm text-text-primary mt-3 leading-relaxed">{a.text}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-white p-12 text-center">
      <p className="text-text-secondary text-sm">{text}</p>
    </div>
  );
}
