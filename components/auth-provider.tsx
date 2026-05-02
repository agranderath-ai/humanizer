"use client";

import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { aktuellerNutzer, type User, type UserStatus } from "@/lib/mock-data";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (name: string, fakultaet: string) => void;
  logout: () => void;
  setStatus: (status: UserStatus) => void;
}

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "vision.auth";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [hydrated, setHydrated] = React.useState(false);
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setUser(JSON.parse(raw) as User);
      }
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    const isPublic = pathname === "/login";
    if (!user && !isPublic) {
      router.replace("/login");
    } else if (user && isPublic) {
      router.replace("/dashboard");
    }
  }, [hydrated, user, pathname, router]);

  const login = React.useCallback(
    (name: string, fakultaet: string) => {
      const next: User = {
        ...aktuellerNutzer,
        name: name || aktuellerNutzer.name,
        fakultaet: fakultaet || aktuellerNutzer.fakultaet,
        status: "online",
      };
      setUser(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      router.replace("/dashboard");
    },
    [router]
  );

  const logout = React.useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    router.replace("/login");
  }, [router]);

  const setStatus = React.useCallback((status: UserStatus) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, status };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const value = React.useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      logout,
      setStatus,
    }),
    [user, login, logout, setStatus]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth muss innerhalb eines AuthProvider verwendet werden");
  }
  return ctx;
}
