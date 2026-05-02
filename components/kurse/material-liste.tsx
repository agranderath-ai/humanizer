"use client";

import {
  FileText,
  FileVideo,
  FileImage,
  Presentation,
  Download,
  File as FileIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Material } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

const iconForType: Record<Material["typ"], React.ElementRef<"svg"> | any> = {
  pdf: FileText,
  video: FileVideo,
  slide: Presentation,
  doc: FileIcon,
};

const colorForType: Record<Material["typ"], string> = {
  pdf: "bg-red-100 text-red-600",
  video: "bg-purple-100 text-purple-600",
  slide: "bg-amber-100 text-amber-600",
  doc: "bg-blue-100 text-blue-600",
};

const labelForType: Record<Material["typ"], string> = {
  pdf: "PDF",
  video: "Video",
  slide: "Folien",
  doc: "Dokument",
};

export function MaterialListe({ materialien }: { materialien: Material[] }) {
  if (materialien.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
        Noch keine Materialien hochgeladen.
      </div>
    );
  }
  return (
    <ul className="divide-y divide-border rounded-lg border border-border bg-card overflow-hidden">
      {materialien.map((m) => {
        const Icon = iconForType[m.typ] ?? FileImage;
        return (
          <li
            key={m.id}
            className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/40 transition-colors"
          >
            <div
              className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
                colorForType[m.typ]
              }`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground line-clamp-1">
                {m.name}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {labelForType[m.typ]} · {m.groesse} · Hochgeladen am{" "}
                {formatDate(m.hochgeladenAm)}
              </p>
            </div>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download</span>
            </Button>
          </li>
        );
      })}
    </ul>
  );
}
