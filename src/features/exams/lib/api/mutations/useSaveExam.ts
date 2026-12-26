import { useMutation, useQueryClient } from "@tanstack/react-query";

import toast from "react-hot-toast";
import { ISaveExamRequest } from "../../types/exams";
import { saveExamAction } from "../../actions/exams.action";

function useSaveExam(examId?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values: ISaveExamRequest) => {
      const result = await saveExamAction(values, examId);
      if (!result.success) throw new Error(result.message);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["diploma-exams", "list"],
      });
      await queryClient.invalidateQueries({
        queryKey: ["diploma-exams", "detail"],
      });
      toast.success("Exam saved successfully.");
    },
    onError: (error) => toast.error(error.message),
  });
}
export default useSaveExam;
