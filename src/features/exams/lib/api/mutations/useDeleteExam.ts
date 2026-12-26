import { useMutation, useQueryClient } from "@tanstack/react-query";

import toast from "react-hot-toast";
import { deleteExamAction } from "../../actions/exams.action";

function useDeleteExam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (examId: string) => {
      const result = await deleteExamAction(examId);
      if (!result.success) throw new Error(result.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diploma-exams", "list"] });

      toast.success("Exam deleted successfully.");
    },
    onError: (error) => toast.error(error.message),
  });
}

export default useDeleteExam;
