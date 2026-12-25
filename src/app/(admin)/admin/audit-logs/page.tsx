import AdminAuditLogsTable from "@/features/audit-logs/components/admin-audit-logs-table";
import { Suspense } from "react";

function AuditLogsPage() {
  return (
    <Suspense>
      <AdminAuditLogsTable />
    </Suspense>
  );
}

export default AuditLogsPage;
