import { useQuery } from "@tanstack/react-query";
import { fetchSubmissionById } from "../submission.query";

function useSubmissionById(examId: string, submissionId: string) {
  console.log("inside hook", examId);
  return useQuery({
    queryKey: ["submission", submissionId, examId],
    queryFn: () => fetchSubmissionById(examId, submissionId),
    // enabled: Boolean(diplomaId),
  });
}

export default useSubmissionById;
