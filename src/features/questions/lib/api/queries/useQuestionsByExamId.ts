import { useQuery } from "@tanstack/react-query";
import { fetchQuestionsByExamId } from "../auestions.query";

function useQuestionsByExamId(examId: string) {
  console.log("inside hook", examId);
  return useQuery({
    queryKey: ["exam", examId, "questions"],
    queryFn: () => fetchQuestionsByExamId(examId),
    // enabled: Boolean(diplomaId),
  });
}

export default useQuestionsByExamId;
