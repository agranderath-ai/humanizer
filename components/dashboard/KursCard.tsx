import Link from "next/link";
import { Kurs } from "@/lib/mock-data";
import { KursIcon } from "@/components/ui/KursIcon";
import { Progress } from "@/components/ui/Progress";
import { ChevronRight } from "lucide-react";

export function KursCard({ kurs }: { kurs: Kurs }) {
  return (
    <Link
      href={`/kurse/${kurs.id}`}
      className="block rounded-xl border border-border bg-white p-5 hover:shadow-card-hover hover:border-primary/30 transition-all group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <KursIcon name={kurs.icon} color={kurs.farbe} size="lg" />
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold text-text-primary truncate">
              {kurs.name}
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              {kurs.semester} · {kurs.dozent}
            </p>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0" />
      </div>
      <div>
        <div className="flex justify-between items-center mb-1.5 text-xs">
          <span className="text-text-secondary">Fortschritt</span>
          <span className="font-semibold text-text-primary">{kurs.fortschritt}%</span>
        </div>
        <Progress value={kurs.fortschritt} color={kurs.farbe} />
      </div>
    </Link>
  );
}
