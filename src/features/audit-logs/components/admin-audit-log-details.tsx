"use client";
import { useRouter } from "next/navigation";
import useDeleteAuditLogById from "../lib/api/mutations/useDeleteAuditLogById";
import useAuditLog from "../lib/api/queries/useAuditLog";
import AdminAuditLogDetailsCard from "./admin-audit-log-details-card";
import { ExternalLink, Trash2 } from "lucide-react";
import PageHeader from "@/features/admin-dashboard/components/page-header";
import Link from "next/link";
import { Can } from "@/features/authorization/rbac/rbac-react";

function AdminAuditLogDetails({ logId }: { logId: string }) {
  const router = useRouter();
  const { data, isPending, isError } = useAuditLog(logId);

  const deleteAuditLogByIdMutation = useDeleteAuditLogById();

  if (isPending) return <p className="p-6">Loading...</p>;
  if (isError) return <p className="p-6">Could not load the diploma.</p>;

  const auditLog = data.payload.auditLog;

  function handleDeleteAuditLog() {
    deleteAuditLogByIdMutation.mutate(auditLog.id, {
      onSuccess: () => {
        router.replace("/admin/audit-logs");
      },
    });
  }
  return (
    <div className="min-h-full bg-gray-100 font-mono">
      <PageHeader>
        <div className="flex flex-col ">
          <h1 className="font-sans text-lg font-semibold">
            {auditLog.entityType[0].toUpperCase() +
              auditLog.entityType.slice(1)}{" "}
            {auditLog.action.charAt(0).toUpperCase() +
              auditLog.action.slice(1).toLowerCase()}
            {" By "}
            {auditLog.actorUsername}
          </h1>
          <div className="text-gray-400 flex gap-1 ">
            <p>Entity:</p>
            <Link
              className="flex items-center gap-0.5 border-b "
              href={`/admin/${auditLog.entityType}s/${auditLog.entityId}`}
            >
              {auditLog.entityType[0].toUpperCase() +
                auditLog.entityType.slice(1)}
              : [{auditLog.entityId}] <ExternalLink className="size-3.5" />
            </Link>
          </div>
        </div>
        <Can permission="auditLogs:delete-one">
          <div className="ml-auto flex gap-2.5">
            <button
              type="button"
              onClick={() => handleDeleteAuditLog()}
              className={`flex h-10 items-center rounded-none gap-2.5 px-4 text-sm bg-red-600 text-white hover:bg-red-700`}
            >
              <Trash2 className="size-4" />
              Delete
            </button>
          </div>
        </Can>
      </PageHeader>
      <AdminAuditLogDetailsCard auditLog={auditLog} />
    </div>
  );
}

export default AdminAuditLogDetails;
