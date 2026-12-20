import { Can } from "@/features/authorization/rbac/rbac-react";
import DiplomasList from "@/features/diplomas/components/user-diplomas-list";
import UserDashboardPageHeading from "@/features/user-dashboard/components/user-dashboard-page-heading";
import { GraduationCap } from "lucide-react";

function DiplomasPage() {
  return (
    <div className="space-y-6">
      <UserDashboardPageHeading title="Diplomas" icon={GraduationCap} />

      <Can
        permission="diplomas:view"
        fallback={<p>You don&apos;t have permission to view diplomas.</p>}
      >
        <DiplomasList />
      </Can>
    </div>
  );
}

export default DiplomasPage;

// icon={GraduationCap}   // Passing the component itself
// icon={<GraduationCap />} // Passing an already-rendered element
