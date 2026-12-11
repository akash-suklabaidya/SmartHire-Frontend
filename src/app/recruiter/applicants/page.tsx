import type { Metadata } from "next";
import { RecruiterSubpageStub } from "@/components/recruiter/RecruiterSubpageStub";

export const metadata: Metadata = {
  title: "Applicants | SmartHire",
};

export default function RecruiterApplicantsPage() {
  return (
    <RecruiterSubpageStub
      sectionTitle="Applicants"
      heading="Applicants"
      description="Review job applicants, match scores, AI summaries, and update hiring stages."
      endpointHint="GET /api/jobs/{jobId}/applications & PATCH /api/jobs/applications/{id}/status"
    />
  );
}
