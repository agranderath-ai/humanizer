"use client";

import * as React from "react";
import Link from "next/link";
import {
  Bell,
  Mail,
  GraduationCap,
  LogOut,
  User as UserIcon,
  Settings,
  Circle,
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { cn, getInitials } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { UserStatus } from "@/lib/mock-data";
import { ungelesenGesamt } from "@/lib/mock-data";

const statusLabels: Record<UserStatus, string> = {
  online: "Online",
  abwesend: "Abwesend",
  offline: "Offline",
};

const statusDotColor: Record<UserStatus, string> = {
  online: "bg-emerald-500",
  abwesend: "bg-amber-500",
  offline: "bg-slate-400",
};

export function Topbar() {
  const { user, logout, setStatus } = useAuth();
  const ungelesen = ungelesenGesamt();
  const [benachrichtigungen] = React.useState(3);

  if (!user) return null;

  return (
    <header className="h-16 shrink-0 border-b border-border bg-white flex items-center px-6 gap-6">
      {/* mobile-only logo */}
      <div className="md:hidden flex items-center gap-2">
        <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
          <GraduationCap className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="text-lg font-semibold tracking-tight">Vision</span>
      </div>

      {/* schnelllinks */}
      <nav className="hidden md:flex items-center gap-1 text-sm">
        <Link
          href="/dashboard"
          className="px-3 py-1.5 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          Home
        </Link>
        <Link
          href="/kurse"
          className="px-3 py-1.5 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          Kurse
        </Link>
        <Link
          href="/chats"
          className="px-3 py-1.5 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          Chats
        </Link>
      </nav>

      <div className="flex-1" />

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className="relative h-10 w-10 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label="Benachrichtigungen"
        >
          <Bell className="h-5 w-5" />
          {benachrichtigungen > 0 && (
            <span className="absolute top-1.5 right-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 text-[10px] font-semibold text-white">
              {benachrichtigungen}
            </span>
          )}
        </button>
        <Link
          href="/chats"
          className="relative h-10 w-10 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label="Nachrichten"
        >
          <Mail className="h-5 w-5" />
          {ungelesen > 0 && (
            <span className="absolute top-1.5 right-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 text-[10px] font-semibold text-white">
              {ungelesen}
            </span>
          )}
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="ml-2 flex items-center gap-2.5 rounded-full pl-2 pr-3 py-1.5 hover:bg-muted transition-colors"
            >
              <div className="relative">
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center">
                  {getInitials(user.name)}
                </div>
                <span
                  className={cn(
                    "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-white",
                    statusDotColor[user.status]
                  )}
                />
              </div>
              <div className="hidden sm:flex flex-col items-start text-left leading-tight">
                <span className="text-sm font-medium">{user.name}</span>
                <span className="text-[11px] text-muted-foreground">
                  {statusLabels[user.status]}
                </span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuLabel className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center">
                {getInitials(user.name)}
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm">{user.name}</span>
                <span className="text-xs text-muted-foreground font-normal">
                  {user.fakultaet}
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
              Status
            </DropdownMenuLabel>
            {(Object.keys(statusLabels) as UserStatus[]).map((s) => (
              <DropdownMenuItem
                key={s}
                onClick={() => setStatus(s)}
                className="flex items-center gap-2"
              >
                <Circle
                  className={cn(
                    "h-2.5 w-2.5 fill-current",
                    s === "online"
                      ? "text-emerald-500"
                      : s === "abwesend"
                      ? "text-amber-500"
                      : "text-slate-400"
                  )}
                />
                {statusLabels[s]}
                {user.status === s && (
                  <span className="ml-auto text-xs text-muted-foreground">
                    aktiv
                  </span>
                )}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/einstellungen">
                <UserIcon className="h-4 w-4" />
                Profil
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/einstellungen">
                <Settings className="h-4 w-4" />
                Einstellungen
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-error">
              <LogOut className="h-4 w-4" />
              Abmelden
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
