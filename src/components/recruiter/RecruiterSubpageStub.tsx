"use client";

import Link from "next/link";
import { RecruiterShell } from "@/components/layout/RecruiterShell";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export interface RecruiterSubpageStubProps {
  sectionTitle: string;
  heading: string;
  description: string;
  endpointHint: string;
}

export function RecruiterSubpageStub({
  sectionTitle,
  heading,
  description,
  endpointHint,
}: RecruiterSubpageStubProps) {
  return (
    <RecruiterShell sectionTitle={sectionTitle}>
      {() => (
        <div className="space-y-6">
          <div>
            <h1 className="text-[26px] leading-tight font-bold tracking-tight text-ink lg:text-page-title">
              {heading}
            </h1>
            <p className="mt-1.5 text-body text-ink-muted">{description}</p>
          </div>

          <Card className="p-5 lg:p-8">
            <Badge variant="brand">Coming next</Badge>
            <h2 className="mt-4 text-card font-semibold text-ink">
              Ready to wire this section next
            </h2>
            <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-ink-muted">
              This view is connected to the Recruiter workspace navigation and
              will integrate with{" "}
              <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-[12px] text-ink">
                {endpointHint}
              </code>
              .
            </p>
            <div className="mt-5">
              <Link
                href="/recruiter"
                className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-surface px-4 text-[13px] font-medium text-ink transition-colors hover:bg-canvas"
              >
                Back to Overview
              </Link>
            </div>
          </Card>
        </div>
      )}
    </RecruiterShell>
  );
}
