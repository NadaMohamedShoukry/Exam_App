import {
  IGetAuditLogResponse,
  IGetAuditLogsParams,
  IGetAuditLogsResponse,
} from "../types/audit-logs";

export async function fetchAuditLogs(
  params: IGetAuditLogsParams,
): Promise<IGetAuditLogsResponse> {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") query.set(key, String(value));
  });

  const response = await fetch(`/api/audit-logs?${query}`);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message ?? "Could not load audit logs");
  }

  return result;
}
export async function fetchAuditLog(
  logId: string,
): Promise<IGetAuditLogResponse> {
  const response = await fetch(`/api/audit-logs/${logId}`);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message ?? "Could not load audit log");
  }

  return result;
}
