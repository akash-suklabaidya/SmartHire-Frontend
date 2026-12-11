import type { Metadata } from "next";
import { RecruiterSubpageStub } from "@/components/recruiter/RecruiterSubpageStub";

export const metadata: Metadata = {
  title: "My Jobs | SmartHire",
};

export default function RecruiterJobsPage() {
  return (
    <RecruiterSubpageStub
      sectionTitle="My jobs"
      heading="My jobs"
      description="Manage all published job openings, inspect descriptions, and create new roles."
      endpointHint="GET /api/jobs & POST /api/jobs"
    />
  );
}
