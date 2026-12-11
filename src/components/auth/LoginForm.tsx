"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { AuthShell } from "./AuthShell";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginUser } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import { getRoleHomePath, getSession, saveSessionToken } from "@/lib/auth/session";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const justRegistered = searchParams.get("registered") === "1";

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await loginUser({ email: trimmedEmail, password });
      const session = saveSessionToken(response.data);

      if (!session) {
        setError("Received an invalid session token from the server.");
        return;
      }

      toast.success("Signed in successfully");
      router.replace(getRoleHomePath(session.role));
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message.replace(/^Error:\s*/i, ""));
      } else {
        setError("Unable to reach the server. Please try again in a moment.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell
      headline="The right people, in the right roles."
      description="AI-powered matching, clear hiring pipelines, and real-time updates in one calm workspace."
      highlightTitle="Intelligent matching, end to end."
      highlightDescription="Connect talent and hiring teams faster with semantic resume matching, live status updates, and contextual AI insights."
    >
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-[26px] leading-tight font-bold tracking-tight text-ink">
            Welcome back
          </h2>
          <p className="text-[14px] text-ink-muted">
            Sign in to your Candidate, Recruiter, or Admin account.
          </p>
        </div>

        {justRegistered && !error && (
          <Alert variant="success">
            Account created successfully. Sign in to continue.
          </Alert>
        )}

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
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
            required
          />

          <Button
            type="submit"
            className="mt-2 w-full"
            isLoading={isSubmitting}
            loadingText="Signing in..."
          >
            Sign in
          </Button>
        </form>

        <p className="text-center text-[13px] text-ink-muted">
          New to SmartHire?{" "}
          <Link
            href="/register"
            className="font-medium text-brand transition-colors hover:text-brand-dark"
          >
            Create an account
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
