import type { Metadata } from "next";
import { RecruiterSubpageStub } from "@/components/recruiter/RecruiterSubpageStub";

export const metadata: Metadata = {
  title: "Talent Discovery | SmartHire",
};

export default function RecruiterDiscoveryPage() {
  return (
    <RecruiterSubpageStub
      sectionTitle="Talent discovery"
      heading="Talent discovery"
      description="Search candidates semantically using pgvector embeddings and AI match summaries."
      endpointHint="GET /api/jobs/{jobId}/matches & POST /api/jobs/match-candidates"
    />
  );
}
