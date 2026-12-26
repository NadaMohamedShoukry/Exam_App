import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createBulkQuestionsAction } from "../../actions/questions.action";

import { ICreateBulkQuestionsRequest } from "../../types/questions";

type CreateBulkQuestionsProps = { examId: string };

function useCreateBulkQuestions({ examId }: CreateBulkQuestionsProps) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values: ICreateBulkQuestionsRequest) => {
      const result = await createBulkQuestionsAction(values, examId);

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

export default useCreateBulkQuestions;
