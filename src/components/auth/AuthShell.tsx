import type { ReactNode } from "react";
import Link from "next/link";

export interface AuthShellProps {
  headline: string;
  description: string;
  highlightTitle?: string;
  highlightDescription?: string;
  children: ReactNode;
}

export function AuthShell({
  headline,
  description,
  highlightTitle,
  highlightDescription,
  children,
}: AuthShellProps) {
  return (
    <main className="flex flex-1 items-center justify-center bg-canvas px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid w-full max-w-[1040px] min-h-[620px] grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_16px_40px_-24px_rgba(23,38,64,0.16)] lg:grid-cols-[42%_58%]">
        {/* Brand & Context Panel */}
        <aside className="flex flex-col justify-between gap-10 border-b border-border bg-brand-tint/55 p-8 sm:p-10 lg:border-r lg:border-b-0">
          <div>
            <Link
              href="/login"
              className="inline-block text-[20px] font-bold tracking-tight text-ink"
            >
              SmartHire
            </Link>
          </div>

          <div className="space-y-4">
            <h1 className="text-[30px] leading-[1.18] font-bold tracking-tight text-ink sm:text-[32px]">
              {headline}
            </h1>
            <p className="max-w-[34ch] text-[15px] leading-relaxed text-ink-muted">
              {description}
            </p>
          </div>

          {highlightTitle && highlightDescription ? (
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-[15px] font-semibold text-ink">
                {highlightTitle}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">
                {highlightDescription}
              </p>
            </div>
          ) : (
            <div className="hidden lg:block" aria-hidden="true" />
          )}
        </aside>

        {/* Form Panel */}
        <section className="flex items-center justify-center bg-surface p-8 sm:p-12">
          <div className="w-full max-w-[380px]">{children}</div>
        </section>
      </div>
    </main>
  );
}
