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
} from "lucide-react";
import { cn } from "@/lib/utils";
import { chats, kurse } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/Avatar";
import { KursIcon } from "@/components/ui/KursIcon";

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/kurse", label: "Kurse", icon: BookOpen },
  { href: "/chats", label: "Chats", icon: MessageSquare, badgeKey: "chats" as const },
  { href: "/kalender", label: "Kalender", icon: Calendar },
  { href: "/einstellungen", label: "Einstellungen", icon: Settings },
];

// Deduplicate Home and Dashboard - actually the spec asks for both
// Remove duplicate - keep both as separate entries but Home points to dashboard.
const cleanedNav = [
  { href: "/dashboard", label: "Home", icon: Home, match: ["/"] },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, match: ["/dashboard"] },
  { href: "/kurse", label: "Kurse", icon: BookOpen, match: ["/kurse"] },
  { href: "/chats", label: "Chats", icon: MessageSquare, match: ["/chats"], badgeKey: "chats" },
  { href: "/kalender", label: "Kalender", icon: Calendar, match: ["/kalender"] },
  { href: "/einstellungen", label: "Einstellungen", icon: Settings, match: ["/einstellungen"] },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const ungelesenGesamt = chats.reduce((sum, c) => sum + c.ungelesen, 0);
  const aktiveChats = chats.slice(0, 4);

  return (
    <aside className="w-60 bg-sidebar text-slate-200 flex flex-col h-screen flex-shrink-0">
      {/* Logo */}
      <div className="h-14 flex items-center px-5 border-b border-white/5">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center font-bold text-white text-sm">
            V
          </div>
          <span className="text-lg font-semibold text-white tracking-tight">Vision</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-0.5">
          {cleanedNav.map((item) => {
            const Icon = item.icon;
            const active = item.match.some((m) =>
              m === "/dashboard"
                ? pathname === "/dashboard"
                : m === "/"
                ? pathname === "/"
                : pathname?.startsWith(m),
            );
            const showBadge = "badgeKey" in item && ungelesenGesamt > 0;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors group",
                  active
                    ? "bg-sidebar-active text-white"
                    : "text-slate-300 hover:bg-sidebar-hover hover:text-white",
                )}
              >
                <Icon className="h-[18px] w-[18px] flex-shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                {showBadge && (
                  <span className="rounded-full bg-primary px-1.5 min-w-[20px] text-center text-[11px] font-semibold text-white leading-5">
                    {ungelesenGesamt}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Aktive Chats */}
        <div className="mt-8 px-3">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Aktive Chats
          </h4>
          <div className="space-y-0.5 -mx-3">
            {aktiveChats.map((c) => (
              <Link
                key={c.id}
                href="/chats"
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg hover:bg-sidebar-hover transition-colors"
              >
                <Avatar name={c.name} size="sm" status={c.status} />
                <span className="flex-1 text-sm truncate text-slate-300">{c.name}</span>
                {c.ungelesen > 0 && (
                  <span className="rounded-full bg-primary h-2 w-2" />
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Meine Kurse */}
        <div className="mt-6 px-3">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Meine Kurse
          </h4>
          <div className="space-y-0.5 -mx-3">
            {kurse.map((k) => (
              <Link
                key={k.id}
                href={`/kurse/${k.id}`}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg hover:bg-sidebar-hover transition-colors group"
              >
                <KursIcon name={k.icon} color={k.farbe} size="sm" />
                <span className="flex-1 text-sm truncate text-slate-300 group-hover:text-white">
                  {k.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-white/5 text-xs text-slate-500">
        Vision · MVP v0.1
      </div>
    </aside>
  );
}
