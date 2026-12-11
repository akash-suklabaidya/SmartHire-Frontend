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
    <main className="flex flex-1 items-start justify-center bg-canvas px-4 py-6 lg:items-center lg:px-8 lg:py-8">
      <div className="grid w-full max-w-[1040px] grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_16px_40px_-24px_rgba(23,38,64,0.16)] lg:min-h-[620px] lg:grid-cols-[42%_58%]">
        {/* Brand & Context Panel */}
        <aside className="flex flex-col justify-between gap-5 border-b border-border bg-brand-tint/55 p-6 lg:gap-10 lg:border-r lg:border-b-0 lg:p-10">
          <div>
            <Link
              href="/login"
              className="inline-block text-[20px] font-bold tracking-tight text-ink"
            >
              SmartHire
            </Link>
          </div>

          <div className="space-y-2.5 lg:space-y-4">
            <h1 className="text-[24px] leading-[1.2] font-bold tracking-tight text-ink lg:text-[32px] lg:leading-[1.18]">
              {headline}
            </h1>
            <p className="max-w-[34ch] text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">
              {description}
            </p>
          </div>

          {highlightTitle && highlightDescription ? (
            <div className="hidden rounded-xl border border-border bg-surface p-5 lg:block">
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
        <section className="flex items-center justify-center bg-surface px-6 py-7 lg:p-12">
          <div className="w-full max-w-[380px]">{children}</div>
        </section>
      </div>
    </main>
  );
}
