"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function Page() {
  const router = useRouter();
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (isAuthenticated) router.replace("/dashboard");
    else router.replace("/login");
  }, [isAuthenticated, loading, router]);

  return (
    <div className="h-screen w-full flex items-center justify-center bg-background">
      <div className="text-text-secondary text-sm">Vision wird geladen…</div>
    </div>
  );
}
