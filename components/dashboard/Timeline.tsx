import Link from "next/link";
import { kurse } from "@/lib/mock-data";
import { KursIcon } from "@/components/ui/KursIcon";
import { formatRelative } from "@/lib/utils";
import { Clock } from "lucide-react";

export function Timeline() {
  const sortiert = [...kurse].sort(
    (a, b) => b.letzterZugriff.getTime() - a.letzterZugriff.getTime(),
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
          Zuletzt geöffnet
        </h2>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
        {sortiert.map((k) => (
          <Link
            key={k.id}
            href={`/kurse/${k.id}`}
            className="flex-shrink-0 w-64 rounded-xl border border-border bg-white p-4 hover:shadow-card-hover hover:border-primary/30 transition-all group"
          >
            <div className="flex items-center gap-3 mb-2">
              <KursIcon name={k.icon} color={k.farbe} size="md" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-text-primary truncate">
                  {k.name}
                </div>
                <div className="text-xs text-text-secondary truncate">
                  {k.dozent}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-text-secondary">
              <Clock className="h-3.5 w-3.5" />
              <span>{formatRelative(k.letzterZugriff)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
