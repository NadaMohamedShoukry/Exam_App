import { useQuery } from "@tanstack/react-query";
import { IGetAuditLogsParams } from "../../types/audit-logs";
import { fetchAuditLogs } from "../audit-logs.query";

export default function useAuditLogs(params: IGetAuditLogsParams = {}) {
  return useQuery({
    queryKey: ["audit-logs", params],
    queryFn: () => fetchAuditLogs(params),
    // placeholderData: keepPreviousData,
  });
}
