import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
import { IGetExamQuestionsResponse } from "../types/questions";

export async function getQuestionsByExamId(
  accessToken: string,
  examId: string,
): Promise<IGetExamQuestionsResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get exam id ");
  const response = await api.get<IGetExamQuestionsResponse>(
    `api/questions/exam/${encodeURIComponent(examId)}`,
  );
  console.log(response.data);
  return response.data;
}
