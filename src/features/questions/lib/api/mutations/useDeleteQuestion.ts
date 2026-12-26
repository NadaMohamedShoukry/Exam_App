import { useMutation, useQueryClient } from "@tanstack/react-query";

import toast from "react-hot-toast";
import { deleteQuestionAction } from "../../actions/questions.action";

function useDeleteQuestion(examId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (questionId: string) => {
      const result = await deleteQuestionAction(questionId);
      if (!result.success) throw new Error(result.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["exam", examId, "questions"],
      });

      toast.success("Question deleted successfully.");
    },
    onError: (error) => toast.error(error.message),
  });
}

export default useDeleteQuestion;
