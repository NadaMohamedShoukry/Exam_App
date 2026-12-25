import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteDiplomaAction } from "../../actions/diplomas.action";
import toast from "react-hot-toast";

function useDeleteDiploma() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (diplomaId: string) => {
      const result = await deleteDiplomaAction(diplomaId);
      if (!result.success) toast.error(result.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diplomas", "list"] });

      toast.success("Diploma deleted successfully.");
    },
  });
}

export default useDeleteDiploma;
