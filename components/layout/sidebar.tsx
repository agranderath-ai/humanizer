"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  Calendar,
  Settings,
  GraduationCap,
} from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import { chats, kurse, ungelesenGesamt } from "@/lib/mock-data";

const nav = [
  { href: "/dashboard", label: "Home", icon: Home, exact: false },
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    exact: true,
  },
  { href: "/kurse", label: "Kurse", icon: BookOpen, exact: false },
  {
    href: "/chats",
    label: "Chats",
    icon: MessageSquare,
    exact: false,
    badge: ungelesenGesamt(),
  },
  { href: "/kalender", label: "Kalender", icon: Calendar, exact: false },
  {
    href: "/einstellungen",
    label: "Einstellungen",
    icon: Settings,
    exact: false,
  },
];

const statusColor: Record<string, string> = {
  online: "bg-emerald-400",
  abwesend: "bg-amber-400",
  offline: "bg-slate-400",
};

export function Sidebar() {
  const pathname = usePathname();

  function isActive(href: string, exact: boolean) {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(href + "/");
  }

  // Use the first nav item as 'Home' link, dashboard is the main active page
  const renderedNav = nav.map((item, idx) => {
    const active =
      item.label === "Dashboard"
        ? pathname === "/dashboard"
        : item.label === "Home"
        ? false // home only highlights via dashboard
        : isActive(item.href, item.exact);
    return { ...item, active, key: `${item.label}-${idx}` };
  });

  return (
    <aside className="hidden md:flex md:flex-col w-60 shrink-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="h-16 flex items-center gap-3 px-5 border-b border-sidebar-border">
        <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
          <GraduationCap className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="text-lg font-semibold tracking-tight text-white">
          Vision
        </span>
      </div>

      <nav className="px-3 py-4 space-y-1">
        {renderedNav.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                item.active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-error px-1.5 text-[11px] font-semibold text-white">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="mt-2 border-t border-sidebar-border pt-4 px-3 pb-2">
        <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Aktive Chats
        </p>
        <div className="mt-2 space-y-1">
          {chats.slice(0, 4).map((c) => (
            <Link
              key={c.partner.id}
              href="/chats"
              className="flex items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-white/5"
            >
              <div className="relative">
                <div className="h-7 w-7 rounded-full bg-slate-700 text-slate-100 text-[11px] font-semibold flex items-center justify-center">
                  {getInitials(c.partner.name)}
                </div>
                <span
                  className={cn(
                    "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-sidebar",
                    statusColor[c.partner.status]
                  )}
                />
              </div>
              <span className="text-xs truncate text-slate-300 flex-1">
                {c.partner.name}
              </span>
              {c.partner.ungelesen > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 text-[10px] font-semibold text-white">
                  {c.partner.ungelesen}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-auto border-t border-sidebar-border p-3">
        <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Meine Kurse
        </p>
        <div className="mt-2 grid grid-cols-4 gap-2 px-1">
          {kurse.map((k) => (
            <Link
              key={k.id}
              href={`/kurse/${k.id}`}
              title={k.name}
              className="aspect-square rounded-lg flex items-center justify-center text-[10px] font-bold text-white shadow-sm hover:scale-105 transition-transform"
              style={{ backgroundColor: k.farbe }}
            >
              {k.icon}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
