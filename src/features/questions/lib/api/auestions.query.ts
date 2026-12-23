import { IGetExamQuestionsResponse } from "../types/questions";

export async function fetchQuestionsByExamId(
  examId: string,
): Promise<IGetExamQuestionsResponse> {
  console.log("before");
  const response = await fetch(
    `/api/diploma-exams/${encodeURIComponent(examId)}/questions`,
  );
  console.log("after");
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message ?? "Failed to fetch exam questions");
  }
  console.log(result);
  return result;
}
