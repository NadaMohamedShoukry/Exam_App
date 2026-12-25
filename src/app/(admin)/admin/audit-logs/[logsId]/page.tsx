interface AuditLogsDetailsPageProps {
  params: Promise<{ logId: string }>;
}
async function AuditLogsDetailsPage({ params }: AuditLogsDetailsPageProps) {
  const { logId } = await params;
  return <div>{logId}</div>;
}

export default AuditLogsDetailsPage;
