import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create account | SmartHire",
  description: "Create a Candidate or Recruiter account on SmartHire.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
