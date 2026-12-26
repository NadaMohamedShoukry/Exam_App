import { useQuery } from "@tanstack/react-query";
import { fetchAuditLog } from "../audit-logs.query";

function useAuditLog(logId: string) {
  return useQuery({
    queryKey: ["audit-log", logId],
    queryFn: () => fetchAuditLog(logId),
    // placeholderData: keepPreviousData,
  });
}

export default useAuditLog;
