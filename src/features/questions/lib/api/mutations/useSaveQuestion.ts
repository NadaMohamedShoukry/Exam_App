import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { saveQuestionAction } from "../../actions/questions.action";

import { ISaveQuestionRequest } from "../../types/questions";

type SaveQuestionProps = {
  examId: string;
  questionId?: string;
};

function useSaveQuestion({ examId, questionId }: SaveQuestionProps) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values: ISaveQuestionRequest) => {
      const result = await saveQuestionAction(values, examId, questionId);

      if (!result.success) throw new Error(result.message);

      return result;
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
      toast.success(result.message);
    },
    onError: (error) => toast.error(error.message),
  });
}
export default useSaveQuestion;
