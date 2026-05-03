"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, Mail, ChevronDown, LogOut, Search, User } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { useAuth } from "@/lib/auth-context";
import { chats } from "@/lib/mock-data";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function Topbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const ungelesen = chats.reduce((s, c) => s + c.ungelesen, 0);
  const benachrichtigungen = 3;

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!user) return null;

  return (
    <header className="h-14 bg-white border-b border-border flex items-center px-6 gap-6 flex-shrink-0">
      {/* Schnelllinks */}
      <nav className="flex items-center gap-1 text-sm">
        <Link
          href="/dashboard"
          className="px-3 py-1.5 rounded-md text-text-secondary hover:bg-slate-100 hover:text-text-primary transition-colors"
        >
          Home
        </Link>
        <Link
          href="/kurse"
          className="px-3 py-1.5 rounded-md text-text-secondary hover:bg-slate-100 hover:text-text-primary transition-colors"
        >
          Kurse
        </Link>
        <Link
          href="/chats"
          className="px-3 py-1.5 rounded-md text-text-secondary hover:bg-slate-100 hover:text-text-primary transition-colors"
        >
          Chats
        </Link>
      </nav>

      {/* Search (visual) */}
      <div className="flex-1 flex justify-center max-w-xl mx-auto">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            placeholder="Suche Kurse, Chats, Materialien…"
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-slate-100 border border-transparent text-sm placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-border focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Right */}
      <div className="ml-auto flex items-center gap-2">
        <IconWithBadge icon={Bell} count={benachrichtigungen} ariaLabel="Benachrichtigungen" />
        <IconWithBadge icon={Mail} count={ungelesen} ariaLabel="Nachrichten" />

        <div className="h-6 w-px bg-border mx-1" />

        <div className="relative">
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2.5 px-2 py-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Avatar name={user.name} status={user.status} size="md" />
            <div className="hidden md:flex flex-col items-start leading-tight">
              <span className="text-sm font-medium text-text-primary">{user.name}</span>
              <span className="text-[11px] text-text-secondary">{user.fakultät}</span>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </button>

          {open && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setOpen(false)}
                aria-hidden
              />
              <div className="absolute right-0 mt-2 w-60 rounded-xl border border-border bg-white shadow-lg z-20 overflow-hidden">
                <div className="px-4 py-3 border-b border-border">
                  <div className="font-medium text-sm text-text-primary">{user.name}</div>
                  <div className="text-xs text-text-secondary">{user.email}</div>
                  <div className="mt-2 flex items-center gap-1.5 text-xs">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        user.status === "online"
                          ? "bg-success"
                          : user.status === "abwesend"
                          ? "bg-warning"
                          : "bg-slate-400",
                      )}
                    />
                    <span className="text-text-secondary capitalize">{user.status}</span>
                  </div>
                </div>
                <div className="py-1">
                  <Link
                    href="/einstellungen"
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-text-primary hover:bg-slate-50"
                    onClick={() => setOpen(false)}
                  >
                    <User className="h-4 w-4 text-slate-500" />
                    Profil & Einstellungen
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-error hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Abmelden
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function IconWithBadge({
  icon: Icon,
  count,
  ariaLabel,
}: {
  icon: typeof Bell;
  count: number;
  ariaLabel: string;
}) {
  return (
    <button
      aria-label={ariaLabel}
      className="relative h-9 w-9 rounded-lg flex items-center justify-center text-text-secondary hover:bg-slate-100 hover:text-text-primary transition-colors"
    >
      <Icon className="h-[18px] w-[18px]" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-error text-white text-[10px] font-semibold flex items-center justify-center ring-2 ring-white">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}
