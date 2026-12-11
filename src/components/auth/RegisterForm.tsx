"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthShell } from "./AuthShell";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginUser, registerUser } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import { getRoleHomePath, getSession, saveSessionToken } from "@/lib/auth/session";
import { cn } from "@/lib/utils";
import type { RegisterableRole } from "@/types";

const ROLE_OPTIONS: Array<{
  value: RegisterableRole;
  label: string;
  headline: string;
  description: string;
  cta: string;
}> = [
  {
    value: "CANDIDATE",
    label: "Candidate",
    headline: "Make your experience work for you.",
    description:
      "Build a profile, upload your resume and explore roles that fit your strengths.",
    cta: "Create candidate account",
  },
  {
    value: "RECRUITER",
    label: "Recruiter",
    headline: "Find the right people, faster.",
    description:
      "Post roles, surface AI-matched candidates and guide every applicant smoothly.",
    cta: "Create recruiter account",
  },
];

export function RegisterForm() {
  const router = useRouter();

  const [role, setRole] = useState<RegisterableRole>("CANDIDATE");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const existing = getSession();
    if (existing) {
      router.replace(getRoleHomePath(existing.role));
    }
  }, [router]);

  const activeRole =
    ROLE_OPTIONS.find((option) => option.value === role) ?? ROLE_OPTIONS[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setIsSubmitting(true);
    try {
      await registerUser({ email: trimmedEmail, password, role });

      try {
        const loginResponse = await loginUser({
          email: trimmedEmail,
          password,
        });
        const session = saveSessionToken(loginResponse.data);
        if (session) {
          toast.success("Account created! Welcome to SmartHire.");
          router.replace(getRoleHomePath(session.role));
          return;
        }
      } catch {
        // Registration succeeded even if auto-login failed; fall back to /login.
      }

      toast.success("Account created! Sign in to continue.");
      router.replace("/login?registered=1");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message.replace(/^Error:\s*/i, ""));
      } else {
        setError("Unable to create your account right now. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell
      headline={activeRole.headline}
      description={activeRole.description}
    >
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-[26px] leading-tight font-bold tracking-tight text-ink">
            Create your account
          </h2>
          <p className="text-[14px] text-ink-muted">
            Start with a few details. You can complete your profile later.
          </p>
        </div>

        {/* Role Selector */}
        <div
          role="group"
          aria-label="Account role"
          className="grid grid-cols-2 gap-1.5 rounded-lg border border-border bg-canvas p-1"
        >
          {ROLE_OPTIONS.map((option) => {
            const selected = option.value === role;
            return (
              <button
                key={option.value}
                type="button"
                disabled={isSubmitting}
                aria-pressed={selected}
                onClick={() => setRole(option.value)}
                className={cn(
                  "rounded-md px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer",
                  selected
                    ? "bg-surface text-ink shadow-xs border border-border"
                    : "text-ink-muted hover:text-ink border border-transparent",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {error && <Alert variant="error">{error}</Alert>}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            label="Email address"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
            required
          />

          <Input
            label="Password"
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder="Create a password"
            hint="Use at least 6 characters."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
            required
          />

          <Button
            type="submit"
            className="mt-2 w-full"
            isLoading={isSubmitting}
            loadingText="Creating account..."
          >
            {activeRole.cta}
          </Button>
        </form>

        <p className="text-center text-[13px] text-ink-muted">
          Already registered?{" "}
          <Link
            href="/login"
            className="font-medium text-brand transition-colors hover:text-brand-dark"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
