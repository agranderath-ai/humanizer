import { cn, getInitials } from "@/lib/utils";
import { Status } from "@/lib/mock-data";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  status?: Status;
  className?: string;
  bgColor?: string;
}

const sizeMap = {
  sm: "h-7 w-7 text-[10px]",
  md: "h-9 w-9 text-xs",
  lg: "h-11 w-11 text-sm",
};

const dotSizeMap = {
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5",
  lg: "h-3 w-3",
};

const statusColor = {
  online: "bg-success",
  abwesend: "bg-warning",
  offline: "bg-slate-400",
};

// Stable color from name (deterministic)
function colorFromName(name: string): string {
  const colors = [
    "bg-indigo-500",
    "bg-emerald-500",
    "bg-rose-500",
    "bg-amber-500",
    "bg-sky-500",
    "bg-violet-500",
    "bg-pink-500",
    "bg-teal-500",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) | 0;
  return colors[Math.abs(hash) % colors.length];
}

export function Avatar({
  name,
  size = "md",
  status,
  className,
  bgColor,
}: AvatarProps) {
  return (
    <div className={cn("relative inline-flex flex-shrink-0", className)}>
      <div
        className={cn(
          "rounded-full flex items-center justify-center font-semibold text-white",
          sizeMap[size],
          bgColor || colorFromName(name),
        )}
      >
        {getInitials(name)}
      </div>
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 rounded-full ring-2 ring-white",
            dotSizeMap[size],
            statusColor[status],
          )}
        />
      )}
    </div>
  );
}
