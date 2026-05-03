import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type Variant = "default" | "success" | "warning" | "error" | "info" | "muted";

const variantClasses: Record<Variant, string> = {
  default: "bg-slate-100 text-slate-700",
  success: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
  warning: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200",
  error: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200",
  info: "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200",
  muted: "bg-slate-100 text-slate-600",
};

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
