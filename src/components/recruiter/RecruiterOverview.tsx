"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { RecruiterShell } from "@/components/layout/RecruiterShell";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CreateJobModal } from "./CreateJobModal";
import { ApiError } from "@/lib/api/client";
import { fetchJobApplicants, fetchJobs } from "@/lib/api/jobs";
import type { Job, JobApplicant } from "@/types";

interface DashboardState {
  jobs: Job[];
  applicantsByJob: Record<number, JobApplicant[]>;
  isLoading: boolean;
  error: string | null;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return "Recently";
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function isWithinDays(dateString: string, days: number): boolean {
  const timestamp = new Date(dateString).getTime();
  if (Number.isNaN(timestamp)) {
    return false;
  }
  return Date.now() - timestamp <= days * 24 * 60 * 60 * 1000;
}

async function fetchOverviewData(token: string): Promise<{
  jobs: Job[];
  applicantsByJob: Record<number, JobApplicant[]>;
}> {
  const jobs = await fetchJobs(token);
  const applicantResults = await Promise.allSettled(
    jobs.map(async (job) => ({
      jobId: job.id,
      applicants: await fetchJobApplicants(job.id, token),
    })),
  );

  const applicantsByJob: Record<number, JobApplicant[]> = {};
  for (const result of applicantResults) {
    if (result.status === "fulfilled") {
      applicantsByJob[result.value.jobId] = result.value.applicants;
    }
  }

  return { jobs, applicantsByJob };
}

function OverviewContent({ token }: { token: string }) {
  const [createOpen, setCreateOpen] = useState(false);
  const [state, setState] = useState<DashboardState>({
    jobs: [],
    applicantsByJob: {},
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    fetchOverviewData(token)
      .then(({ jobs, applicantsByJob }) => {
        if (cancelled) {
          return;
        }
        setState({
          jobs,
          applicantsByJob,
          isLoading: false,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) {
          return;
        }
        const message =
          err instanceof ApiError
            ? err.message
            : "Unable to load your hiring overview right now.";
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: message,
        }));
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleRetry = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const { jobs, applicantsByJob } = await fetchOverviewData(token);
      setState({
        jobs,
        applicantsByJob,
        isLoading: false,
        error: null,
      });
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to load your hiring overview right now.";
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: message,
      }));
      toast.error(message);
    }
  }, [token]);

  const metrics = useMemo(() => {
    const activeJobs = state.jobs.length;
    const recentJobs = state.jobs.filter((job) =>
      isWithinDays(job.createdAt, 7),
    ).length;

    let totalApplicants = 0;
    let jobsWithApplicants = 0;
    let topMatch: number | null = null;

    for (const job of state.jobs) {
      const list = state.applicantsByJob[job.id] ?? [];
      totalApplicants += list.length;
      if (list.length > 0) {
        jobsWithApplicants += 1;
      }
      for (const applicant of list) {
        if (typeof applicant.match_percentage === "number") {
          topMatch =
            topMatch === null
              ? applicant.match_percentage
              : Math.max(topMatch, applicant.match_percentage);
        }
      }
    }

    return {
      activeJobs,
      recentJobs,
      totalApplicants,
      jobsWithApplicants,
      topMatch,
      latestJobDate: state.jobs[0]
        ? formatDate(state.jobs[0].createdAt)
        : "No posts yet",
    };
  }, [state.applicantsByJob, state.jobs]);

  function handleJobCreated(job: Job) {
    setState((prev) => ({
      ...prev,
      jobs: [job, ...prev.jobs],
      applicantsByJob: {
        ...prev.applicantsByJob,
        [job.id]: [],
      },
    }));
    toast.success(`"${job.title}" published`, {
      description: "AI embeddings are ready for candidate matching.",
    });
  }

  const visibleJobs = state.jobs.slice(0, 5);

  return (
    <>
      {/* Page Title & Action Row */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-[26px] leading-tight font-bold tracking-tight text-ink lg:text-page-title">
            Hiring overview
          </h1>
          <p className="mt-1.5 text-body text-ink-muted">
            A quick view of your open roles and candidate pipeline.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setCreateOpen(true)}
          className="w-full lg:w-auto"
        >
          + Create a job
        </Button>
      </div>

      {state.error && (
        <Alert
          variant="error"
          className="mt-6 flex flex-wrap items-center justify-between gap-3"
        >
          <span>{state.error}</span>
          <Button
            variant="secondary"
            size="md"
            onClick={() => void handleRetry()}
          >
            Retry
          </Button>
        </Alert>
      )}

      {/* KPI Strip */}
      <section
        aria-label="Hiring metrics"
        className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
      >
        <Card className="p-4 lg:p-5">
          <p className="text-[13px] font-medium text-ink-muted">Active jobs</p>
          <p className="mt-2 text-[24px] leading-none font-bold tracking-tight text-ink lg:text-[28px]">
            {state.isLoading ? "—" : metrics.activeJobs}
          </p>
          <p className="mt-2 text-meta text-success lg:mt-2.5">
            {state.isLoading
              ? "Loading openings..."
              : metrics.recentJobs > 0
                ? `${metrics.recentJobs} posted in last 7 days`
                : "Open for candidates"}
          </p>
        </Card>

        <Card className="p-4 lg:p-5">
          <p className="text-[13px] font-medium text-ink-muted">Applicants</p>
          <p className="mt-2 text-[24px] leading-none font-bold tracking-tight text-ink lg:text-[28px]">
            {state.isLoading ? "—" : metrics.totalApplicants}
          </p>
          <p className="mt-2 text-meta text-ink-subtle lg:mt-2.5">
            Across {metrics.activeJobs}{" "}
            {metrics.activeJobs === 1 ? "active role" : "active roles"}
          </p>
        </Card>

        <Card className="p-4 lg:p-5">
          <p className="text-[13px] font-medium text-ink-muted">
            Roles with applicants
          </p>
          <p className="mt-2 text-[24px] leading-none font-bold tracking-tight text-ink lg:text-[28px]">
            {state.isLoading ? "—" : metrics.jobsWithApplicants}
          </p>
          <p className="mt-2 text-meta text-ink-subtle lg:mt-2.5">
            Ready for applicant review
          </p>
        </Card>

        <Card className="p-4 lg:p-5">
          <p className="text-[13px] font-medium text-ink-muted">Top AI match</p>
          <p className="mt-2 text-[24px] leading-none font-bold tracking-tight text-ink lg:text-[28px]">
            {state.isLoading
              ? "—"
              : metrics.topMatch !== null
                ? `${Math.round(metrics.topMatch)}%`
                : "—"}
          </p>
          <p className="mt-2 text-meta text-insight lg:mt-2.5">
            {metrics.topMatch !== null
              ? "Highest semantic resume fit"
              : `Latest post: ${metrics.latestJobDate}`}
          </p>
        </Card>
      </section>

      {/* Main 2-Column Workspace */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Active Job Openings */}
        <Card className="flex flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-4 lg:px-6 lg:py-5">
            <div>
              <h2 className="text-[18px] font-semibold tracking-tight text-ink">
                Active job openings
              </h2>
              <p className="mt-0.5 text-[13px] text-ink-muted">
                Sorted by newest first
              </p>
            </div>

            {state.jobs.length > 0 && (
              <Link
                href="/recruiter/jobs"
                className="shrink-0 text-[13px] font-medium text-brand transition-colors hover:text-brand-dark"
              >
                View all ({state.jobs.length})
              </Link>
            )}
          </div>

          {state.isLoading ? (
            <div className="divide-y divide-border">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="animate-pulse space-y-3 px-4 py-4 lg:px-6 lg:py-5"
                >
                  <div className="h-5 w-48 rounded bg-canvas" />
                  <div className="h-3.5 w-36 rounded bg-canvas" />
                  <div className="h-4 w-full max-w-md rounded bg-canvas" />
                </div>
              ))}
            </div>
          ) : visibleJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-tint text-brand">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
              </div>
              <h3 className="mt-4 text-card font-semibold text-ink">
                No job openings yet
              </h3>
              <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-ink-muted">
                Publish your first role to generate AI embeddings and start
                matching qualified candidates.
              </p>
              <Button
                variant="primary"
                size="md"
                onClick={() => setCreateOpen(true)}
                className="mt-5"
              >
                Create your first job
              </Button>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {visibleJobs.map((job) => {
                const applicants = state.applicantsByJob[job.id] ?? [];
                const applicantCount = applicants.length;

                return (
                  <div
                    key={job.id}
                    className="flex flex-col justify-between gap-4 px-4 py-4 transition-colors hover:bg-canvas/50 lg:flex-row lg:items-center lg:px-6 lg:py-5"
                  >
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-card font-semibold text-ink">
                          {job.title}
                        </h3>
                        <Badge variant="success">Active</Badge>
                      </div>

                      <p className="text-[13px] text-ink-subtle">
                        {applicantCount}{" "}
                        {applicantCount === 1 ? "applicant" : "applicants"}{" "}
                        <span aria-hidden="true">•</span> Posted{" "}
                        {formatDate(job.createdAt)}
                      </p>

                      <p className="line-clamp-2 max-w-2xl text-[13px] leading-relaxed text-ink-muted">
                        {job.description}
                      </p>
                    </div>

                    <div className="grid w-full shrink-0 grid-cols-2 gap-2 lg:flex lg:w-auto lg:items-center">
                      <Link
                        href={`/recruiter/discovery?jobId=${job.id}`}
                        className="inline-flex h-9 items-center justify-center rounded-lg bg-brand-tint px-3.5 text-[13px] font-medium text-brand transition-colors hover:bg-brand-tint/80"
                      >
                        AI matches
                      </Link>
                      <Link
                        href={`/recruiter/applicants?jobId=${job.id}`}
                        className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-surface px-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-canvas"
                      >
                        View applicants
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* Right Rail: Quick Actions + AI Recruiting Tools */}
        <div className="space-y-6">
          <Card className="p-5 lg:p-6">
            <h2 className="text-[18px] font-semibold tracking-tight text-ink">
              Quick actions
            </h2>

            <div className="mt-4 space-y-2.5">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setCreateOpen(true)}
              >
                Create a job
              </Button>

              <Link
                href="/recruiter/discovery"
                className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-border bg-surface px-4 text-[14px] font-medium text-ink transition-colors hover:bg-canvas"
              >
                Discover candidates
              </Link>

              <Link
                href="/recruiter/applicants"
                className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-border bg-surface px-4 text-[14px] font-medium text-ink transition-colors hover:bg-canvas"
              >
                Review applications
              </Link>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-card font-semibold text-ink">
                  AI recruiting tools
                </h3>
                <Badge variant="insight">AI</Badge>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
                Generate tailored interview questions, draft candidate emails,
                and ask questions directly about a candidate&apos;s resume.
              </p>
              <Link
                href="/recruiter/ai"
                className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-lg bg-insight-tint px-3.5 text-[13px] font-medium text-insight transition-opacity hover:opacity-85"
              >
                Open AI workspace
              </Link>
            </div>
          </Card>
        </div>
      </div>

      <CreateJobModal
        open={createOpen}
        token={token}
        onClose={() => setCreateOpen(false)}
        onCreated={handleJobCreated}
      />
    </>
  );
}

export function RecruiterOverview() {
  return (
    <RecruiterShell sectionTitle="Overview">
      {(session) => <OverviewContent token={session.token} />}
    </RecruiterShell>
  );
}
