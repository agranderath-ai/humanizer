import { cn } from "@/lib/utils";

interface KursIconProps {
  name: string;
  color: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: "h-8 w-8 text-[10px]",
  md: "h-10 w-10 text-xs",
  lg: "h-12 w-12 text-sm",
  xl: "h-16 w-16 text-base",
};

export function KursIcon({ name, color, size = "md", className }: KursIconProps) {
  return (
    <div
      className={cn(
        "rounded-lg flex items-center justify-center font-bold text-white flex-shrink-0",
        sizeMap[size],
        className,
      )}
      style={{ backgroundColor: color }}
    >
      {name}
    </div>
  );
}
