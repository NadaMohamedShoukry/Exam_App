"use server";
import { authOptions } from "@/features/authentication/lib/options/auth.options";
import { getAccessToken } from "@/features/authorization/lib/get-access-token";
import { hasPermission } from "@/features/authorization/rbac/rbac";
import { getServerSession } from "next-auth";
import { deleteAllAuditLogs, deleteOneAuditLog } from "../api/audit-logs.api";

export async function deleteAuditLogByIdAction(logId: string) {
  // 1. is this user allowed?
  const session = await getServerSession(authOptions);
  const token = await getAccessToken();
  const permission = "auditLogs:delete-one";

  if (
    !token ||
    !session?.user.role ||
    !hasPermission(session.user.role, permission)
  ) {
    return { success: false, message: "You are not allowed to do this" };
  }

  // 2. send it to Express
  try {
    const res = await deleteOneAuditLog(token, logId);

    return {
      success: true,
      message: res.message || "Audit log deleted successfully",
    };
  } catch {
    return { success: false, message: "Could not delete the audit log" };
  }
}

export async function deleteAuditLogsAction() {
  // 1. is this user allowed?
  const session = await getServerSession(authOptions);
  const token = await getAccessToken();
  const permission = "auditLogs:delete";

  if (
    !token ||
    !session?.user.role ||
    !hasPermission(session.user.role, permission)
  ) {
    return { success: false, message: "You are not allowed to do this" };
  }

  // 2. send it to Express
  try {
    await deleteAllAuditLogs(token);

    return {
      success: true,
      message: "Audit logs deleted successfully",
    };
  } catch {
    return { success: false, message: "Could not delete the audit logs" };
  }
}
