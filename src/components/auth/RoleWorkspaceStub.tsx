"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import {
  clearSession,
  getRoleHomePath,
  getServerSession,
  getSession,
  subscribeSession,
} from "@/lib/auth/session";
import type { UserRole } from "@/types";

export interface RoleWorkspaceStubProps {
  expectedRole: UserRole;
  title: string;
  subtitle: string;
}

export function RoleWorkspaceStub({
  expectedRole,
  title,
  subtitle,
}: RoleWorkspaceStubProps) {
  const router = useRouter();
  const session = useSyncExternalStore(
    subscribeSession,
    getSession,
    getServerSession,
  );

  useEffect(() => {
    if (!session) {
      router.replace("/login");
      return;
    }
    if (session.role !== expectedRole) {
      router.replace(getRoleHomePath(session.role));
    }
  }, [expectedRole, router, session]);

  function handleSignOut() {
    clearSession();
    toast.success("Signed out");
    router.replace("/login");
  }

  if (!session || session.role !== expectedRole) {
    return <main className="flex-1 bg-canvas" />;
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-canvas px-4 py-6 lg:py-10">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-[0_12px_32px_-20px_rgba(23,38,64,0.14)] lg:p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[18px] font-bold tracking-tight text-ink">
            SmartHire
          </span>
          <span className="rounded-full bg-brand-tint px-3 py-1 text-[12px] font-medium text-brand">
            {session.role}
          </span>
        </div>

        <h1 className="mt-6 text-[24px] font-bold tracking-tight text-ink">
          {title}
        </h1>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
          {subtitle}
        </p>

        <div className="mt-6 rounded-xl border border-border bg-canvas px-4 py-3 text-[13px] text-ink-muted">
          Signed in as{" "}
          <span className="font-medium text-ink">{session.email}</span>
        </div>

        <div className="mt-6 flex justify-end">
          <Button variant="secondary" size="md" onClick={handleSignOut}>
            Sign out
          </Button>
        </div>
      </div>
    </main>
  );
}
