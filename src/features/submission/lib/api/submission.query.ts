import { IGetSubmissionByIdResponse } from "../types/submission";

export async function fetchSubmissionById(
  examId: string,
  submissionId: string,
): Promise<IGetSubmissionByIdResponse> {
  console.log("before");
  const response = await fetch(
    `/api/diploma-exams/${encodeURIComponent(examId)}/submissions/${encodeURIComponent(submissionId)}`,
  );
  console.log("after");
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message ?? "Failed to fetch exam result");
  }
  console.log(result);
  return result;
}
