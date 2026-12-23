import { useQuery } from "@tanstack/react-query";
import { fetchQuestionId } from "../auestions.query";

function useQuestionById(examId: string, questionId: string) {
  console.log("inside hook", questionId);
  return useQuery({
    queryKey: ["questions", questionId],
    queryFn: () => fetchQuestionId(examId, questionId),
    // enabled: Boolean(diplomaId),
  });
}

export default useQuestionById;
