import type { Metadata } from "next";
import { RecruiterOverview } from "@/components/recruiter/RecruiterOverview";

export const metadata: Metadata = {
  title: "Hiring Overview | SmartHire",
  description: "Recruiter overview of active jobs and candidate pipeline.",
};

export default function RecruiterPage() {
  return <RecruiterOverview />;
}
