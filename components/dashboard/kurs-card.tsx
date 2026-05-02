import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Kurs } from "@/lib/mock-data";

export function KursCard({ kurs }: { kurs: Kurs }) {
  return (
    <Link href={`/kurse/${kurs.id}`} className="group block">
      <Card className="overflow-hidden transition-all hover:shadow-lg hover:border-primary/40">
        <div
          className="h-24 px-5 flex items-end pb-4 text-white relative"
          style={{ backgroundColor: kurs.farbe }}
        >
          <div className="absolute top-3 right-4 text-[11px] font-medium uppercase tracking-wider bg-white/15 backdrop-blur px-2 py-0.5 rounded">
            {kurs.semester}
          </div>
          <div className="text-xl font-bold tracking-wide">{kurs.icon}</div>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {kurs.name}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">{kurs.dozent}</p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Fortschritt</span>
              <span className="font-medium text-foreground">
                {kurs.fortschritt}% abgeschlossen
              </span>
            </div>
            <Progress value={kurs.fortschritt} />
          </div>
          <div className="flex items-center justify-between pt-2 text-xs">
            <span className="text-muted-foreground">Zum Kurs</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
