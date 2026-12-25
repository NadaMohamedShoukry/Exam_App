import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteAuditLogByIdAction } from "../../actions/audit-logs.action";

function useDeleteAuditLogById() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (logId: string) => {
      const result = await deleteAuditLogByIdAction(logId);
      if (!result.success) toast.error(result.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["audit-logs"] });

      toast.success("Audit log deleted successfully.");
    },
  });
}

export default useDeleteAuditLogById;
