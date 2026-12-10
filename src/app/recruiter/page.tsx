import { RoleWorkspaceStub } from "@/components/auth/RoleWorkspaceStub";

export default function RecruiterPage() {
  return (
    <RoleWorkspaceStub
      expectedRole="RECRUITER"
      title="Recruiter Workspace"
      subtitle="Authentication is connected. Job posting, AI candidate matching, and applicant reviews will live here next."
    />
  );
}
