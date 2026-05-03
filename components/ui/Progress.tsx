import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number; // 0-100
  className?: string;
  color?: string; // hex
  showLabel?: boolean;
}

export function Progress({ value, className, color, showLabel }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("w-full", className)}>
      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${clamped}%`,
            backgroundColor: color || "#4F46E5",
          }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-xs text-text-secondary">{clamped}% abgeschlossen</div>
      )}
    </div>
  );
}
