import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SaveDiplomaRequest } from "../../types/diplomas";
import { saveDiplomaAction } from "../../actions/diplomas.action";
import toast from "react-hot-toast";

function useSaveDiploma(diplomaId?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values: SaveDiplomaRequest) => {
      const result = await saveDiplomaAction(values, diplomaId);
      if (!result.success) toast.error(result.message);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["diplomas", "list"] });
      await queryClient.invalidateQueries({ queryKey: ["diplomas", "detail"] });
      toast.success("Diploma saved successfully.");
    },
  });
}
export default useSaveDiploma;
