import { useMutation } from "@tanstack/react-query";
import { ISubmitExamRequest } from "../../types/submission";
import { submitExamResultsAction } from "../../actions/submission.action";
import toast from "react-hot-toast";

function useSubmitExam() {
  return useMutation({
    mutationFn: async (body: ISubmitExamRequest) => {
      const result = await submitExamResultsAction(body);
      if (!result.success) toast.error(result.message);
      else toast.success(result.message);
      return result.data?.payload;
    },
  });
}

export default useSubmitExam;
