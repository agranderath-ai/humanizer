"use client";

import Link from "next/link";
import { Clock, ChevronRight } from "lucide-react";
import { kurse } from "@/lib/mock-data";
import { relativeTime } from "@/lib/utils";

export function Timeline() {
  const sortiert = [...kurse].sort(
    (a, b) =>
      new Date(b.letzterZugriff).getTime() -
      new Date(a.letzterZugriff).getTime()
  );

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">
          Zuletzt geöffnet
        </h2>
        <Link
          href="/kurse"
          className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
        >
          Alle Kurse <ChevronRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="overflow-x-auto scrollbar-thin -mx-1 px-1 pb-1">
        <div className="flex gap-3 min-w-max">
          {sortiert.map((k) => (
            <Link
              key={k.id}
              href={`/kurse/${k.id}`}
              className="group w-64 shrink-0 rounded-xl border border-border bg-card hover:shadow-md hover:border-primary/40 transition-all overflow-hidden"
            >
              <div
                className="h-16 flex items-center px-4 text-white font-bold text-sm"
                style={{ backgroundColor: k.farbe }}
              >
                <span className="text-base">{k.icon}</span>
                <span className="ml-auto text-[11px] opacity-90">
                  {k.semester}
                </span>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                  {k.name}
                </p>
                <p className="mt-1 text-xs text-muted-foreground inline-flex items-center gap-1.5">
                  <Clock className="h-3 w-3" />
                  {relativeTime(k.letzterZugriff)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
