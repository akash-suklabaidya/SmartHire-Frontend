import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign in | SmartHire",
  description: "Sign in to your SmartHire workspace.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-canvas" />}>
      <LoginForm />
    </Suspense>
  );
}
