import "server-only";
import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
import {
  IDeleteAuditLogsResponse,
  IDeleteOneAuditLogResponse,
  IGetAuditLogResponse,
  IGetAuditLogsParams,
  IGetAuditLogsResponse,
} from "../types/audit-logs";

export async function getAuditLogs(
  accessToken: string,
  params: IGetAuditLogsParams,
) {
  const api = createAxiosApiClient(accessToken);
  const response = await api.get<IGetAuditLogsResponse>(
    "api/admin/audit-logs",
    {
      params,
    },
  );
  return response.data;
}
export async function getAuditLogById(accessToken: string, logId: string) {
  const api = createAxiosApiClient(accessToken);
  const response = await api.get<IGetAuditLogResponse>(
    `api/admin/audit-logs/${encodeURIComponent(logId)}`,
  );
  return response.data;
}
export async function deleteAllAuditLogs(
  accessToken: string,
): Promise<IDeleteAuditLogsResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get diploma id ");
  const response =
    await api.delete<IDeleteAuditLogsResponse>(`api/admin/audit-logs`);
  console.log(response.data);
  return response.data;
}

export async function deleteOneAuditLog(
  accessToken: string,
  logId: string,
): Promise<IDeleteOneAuditLogResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get diploma id ");
  const response = await api.delete<IDeleteOneAuditLogResponse>(
    `api/admin/audit-logs/${encodeURIComponent(logId)}`,
  );
  console.log(response.data);
  return response.data;
}
