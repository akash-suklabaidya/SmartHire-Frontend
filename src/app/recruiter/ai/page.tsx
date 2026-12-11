import type { Metadata } from "next";
import { RecruiterSubpageStub } from "@/components/recruiter/RecruiterSubpageStub";

export const metadata: Metadata = {
  title: "AI Workspace | SmartHire",
};

export default function RecruiterAiPage() {
  return (
    <RecruiterSubpageStub
      sectionTitle="AI workspace"
      heading="AI workspace"
      description="Generate custom interview questions, draft candidate emails, and run Resume Q&A."
      endpointHint="GET .../questions, GET .../email & POST /api/profiles/{id}/ask"
    />
  );
}
