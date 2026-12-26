import AdminAuditLogDetails from "@/features/audit-logs/components/admin-audit-log-details";

interface AuditLogsDetailsPageProps {
  params: Promise<{ logsId: string }>;
}
async function AuditLogsDetailsPage({ params }: AuditLogsDetailsPageProps) {
  const { logsId } = await params;
  return <AdminAuditLogDetails logId={logsId} />;
  // return <div>{logsId}</div>;
}

export default AuditLogsDetailsPage;
