import Link from "next/link";
import { IAuditLog } from "../lib/types/audit-logs";
import { ExternalLink } from "lucide-react";

interface AuditLogDetailsCardProps {
  auditLog: IAuditLog;
}

function AdminAuditLogDetailsCard({ auditLog }: AuditLogDetailsCardProps) {
  const formattedDate = new Date(auditLog.createdAt);

  const updatedFields = Object.keys(auditLog.metadata ?? {});

  return (
    <div className="space-y-5 m-6 bg-white p-6 font-mono text-sm">
      {/* Action */}
      <div>
        <p className="mb-1 text-gray-400">Action</p>
        <p className="font-bold text-amber-600">{auditLog.action}</p>
      </div>

      {/* Method */}
      <div>
        <p className="mb-1 text-gray-400">Method</p>
        <p className="text-gray-800">{auditLog.httpMethod}</p>
      </div>

      {/* User */}
      <div>
        <p className="mb-1 text-gray-400">User</p>
        <p className="text-gray-800">{auditLog.actorUsername}</p>
        <p className="text-gray-500">Email: {auditLog.actorEmail}</p>
        <p className="text-gray-500">IP Address: {auditLog.ipAddress}</p>
        <p className="text-gray-500">
          Role: <span className="text-red-500">{auditLog.actorRole}</span>
        </p>
      </div>

      {/* Entity */}
      <div>
        <p className="mb-1 text-gray-400">Entity</p>
        <div className="flex ">
          <p className="text-gray-800">
            {auditLog.entityType[0].toUpperCase() +
              auditLog.entityType.slice(1)}
            {": "}
          </p>
          <Link
            className="flex items-center gap-0.5"
            href={`/admin/${auditLog.entityType}s/${auditLog.entityId}`}
          >
            [{auditLog.id}] <ExternalLink className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Date & Time */}
      <div>
        <p className="mb-1 text-gray-400">Date & Time</p>
        <p className="text-gray-800">
          {formattedDate.toLocaleTimeString("en-US")} |{" "}
          {formattedDate.toLocaleDateString("en-US", {
            weekday: "short",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Updated Fields */}
      {updatedFields.length > 0 && (
        <div>
          <p className="mb-1 text-gray-400">Updated Fields</p>
          <p className="text-gray-800">{updatedFields.join(", ")}</p>
        </div>
      )}

      {/* Metadata */}
      <div>
        <p className="mb-1 text-gray-400">Metadata</p>
        <pre className="overflow-x-auto whitespace-pre-wrap wrap-break-word bg-gray-200 p-3 text-gray-800">
          {JSON.stringify(auditLog.metadata, null, 2)}
        </pre>
      </div>
    </div>
  );
}

export default AdminAuditLogDetailsCard;
