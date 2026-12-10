import { RoleWorkspaceStub } from "@/components/auth/RoleWorkspaceStub";

export default function CandidatePage() {
  return (
    <RoleWorkspaceStub
      expectedRole="CANDIDATE"
      title="Candidate Workspace"
      subtitle="Authentication is connected. Your job discovery, resume upload, and live application updates will live here next."
    />
  );
}
