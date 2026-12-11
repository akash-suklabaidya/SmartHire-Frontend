"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  clearSession,
  getRoleHomePath,
  getServerSession,
  getSession,
  subscribeSession,
} from "@/lib/auth/session";
import { cn } from "@/lib/utils";
import type { AuthSession } from "@/types";

interface NavItem {
  label: string;
  href: string;
  icon: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Overview",
    href: "/recruiter",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </svg>
    ),
  },
  {
    label: "My jobs",
    href: "/recruiter/jobs",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    label: "Talent discovery",
    href: "/recruiter/discovery",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    label: "Applicants",
    href: "/recruiter/applicants",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: "AI workspace",
    href: "/recruiter/ai",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
      </svg>
    ),
  },
];

function getInitials(email: string): string {
  const local = email.split("@")[0] ?? "R";
  const parts = local.split(/[._-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return local.slice(0, 2).toUpperCase();
}

export interface RecruiterShellProps {
  sectionTitle: string;
  headerAction?: ReactNode;
  children: (session: AuthSession) => ReactNode;
}

export function RecruiterShell({
  sectionTitle,
  headerAction,
  children,
}: RecruiterShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    if (session.role !== "RECRUITER") {
      router.replace(getRoleHomePath(session.role));
    }
  }, [router, session]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  function handleSignOut() {
    clearSession();
    toast.success("Signed out");
    router.replace("/login");
  }

  if (!session || session.role !== "RECRUITER") {
    return <main className="flex-1 bg-canvas" />;
  }

  const initials = getInitials(session.email);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto bg-surface">
      <div>
        <div className="flex items-start justify-between border-b border-border px-5 py-5">
          <div>
            <Link href="/recruiter" className="block">
              <span className="text-[19px] font-bold tracking-tight text-ink">
                SmartHire
              </span>
            </Link>
            <p className="mt-1 text-[11px] font-semibold tracking-wider text-ink-subtle uppercase">
              Recruiter Workspace
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-ink-subtle transition-colors hover:bg-canvas hover:text-ink lg:hidden cursor-pointer"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav aria-label="Recruiter navigation" className="space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/recruiter"
                ? pathname === "/recruiter"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] transition-colors",
                  isActive
                    ? "bg-brand-tint font-semibold text-brand"
                    : "font-medium text-ink-muted hover:bg-canvas hover:text-ink",
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3 rounded-lg bg-canvas px-3 py-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[12px] font-semibold text-brand">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-ink">
              {session.email}
            </p>
            <p className="text-[11px] font-medium text-ink-subtle">Recruiter</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-[13px] font-medium text-ink-muted transition-colors hover:bg-canvas hover:text-ink cursor-pointer"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[250px] shrink-0 border-r border-border bg-surface lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-ink/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-50 w-[260px] max-w-[80vw] border-r border-border bg-surface">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border bg-surface px-4 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="shrink-0 rounded-lg border border-border p-2 text-ink-muted hover:bg-canvas hover:text-ink lg:hidden cursor-pointer"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            <div className="flex min-w-0 items-center gap-2 text-[13px]">
              <span className="shrink-0 text-ink-subtle">Recruiter</span>
              <span className="shrink-0 text-ink-subtle">/</span>
              <span className="truncate font-medium text-ink">
                {sectionTitle}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {headerAction}
            <span
              title={session.email}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-brand-tint text-[11px] font-semibold text-brand lg:hidden"
            >
              {initials}
            </span>
            <div className="hidden items-center gap-2.5 rounded-full border border-border bg-canvas py-1 pr-3 pl-1.5 lg:flex">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-tint text-[11px] font-semibold text-brand">
                {initials}
              </span>
              <span className="max-w-[180px] truncate text-[12px] font-medium text-ink">
                {session.email}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-5 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1160px]">
            {children(session)}
          </div>
        </main>
      </div>
    </div>
  );
}
