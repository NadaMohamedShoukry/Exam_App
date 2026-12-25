import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteAuditLogsAction } from "../../actions/audit-logs.action";

function useDeleteAuditLogs() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const result = await deleteAuditLogsAction();
      if (!result.success) toast.error(result.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["audit-logs"] });

      toast.success("Audit logs deleted successfully.");
    },
  });
}

export default useDeleteAuditLogs;
