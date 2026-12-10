import { RoleWorkspaceStub } from "@/components/auth/RoleWorkspaceStub";

export default function AdminPage() {
  return (
    <RoleWorkspaceStub
      expectedRole="ADMIN"
      title="Admin Workspace"
      subtitle="Authentication is connected. Platform metrics and system monitoring will live here next."
    />
  );
}
