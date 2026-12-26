import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
import {
  ICreateBulkQuestionsRequest,
  ICreateBulkQuestionsResponse,
  IDeleteQuestionResponse,
  IGetExamQuestionsResponse,
  IGetQuestionByIdResponse,
  ISaveQuestionIdInBodyRequest,
  ISaveQuestionRequest,
  ISaveQuestionResponse,
} from "../types/questions";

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

export async function getQuestionsById(
  accessToken: string,
  questionId: string,
): Promise<IGetQuestionByIdResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get question id ");
  const response = await api.get<IGetQuestionByIdResponse>(
    `api/questions/${encodeURIComponent(questionId)}`,
  );
  console.log(response.data);
  return response.data;
}

export async function createQuestion(
  token: string,
  examId: string,
  body: ISaveQuestionRequest,
) {
  const api = createAxiosApiClient(token);

  const { data } = await api.post<ISaveQuestionResponse>(
    `/api/questions/exam/${encodeURIComponent(examId)}`,
    body,
  );

  return data;
}

export async function updateQuestion(
  token: string,
  questionId: string,
  body: ISaveQuestionRequest,
) {
  const api = createAxiosApiClient(token);

  const { data } = await api.put<ISaveQuestionResponse>(
    `/api/questions/${encodeURIComponent(questionId)}`,
    body,
  );

  return data;
}

export async function createBulkQuestions(
  token: string,
  examId: string,
  body: ICreateBulkQuestionsRequest,
) {
  const api = createAxiosApiClient(token);

  const { data } = await api.post<ICreateBulkQuestionsResponse>(
    `/api/questions/exam/${encodeURIComponent(examId)}/bulk`,
    body,
  );

  return data;
}
export async function createQuestionByIdInBody(
  token: string,
  body: ISaveQuestionIdInBodyRequest,
) {
  const api = createAxiosApiClient(token);

  const { data } = await api.post<ISaveQuestionResponse>(
    `/api/questions`,
    body,
  );

  return data;
}

export async function deleteQuestion(token: string, questionId: string) {
  const api = createAxiosApiClient(token);

  const { data } = await api.delete<IDeleteQuestionResponse>(
    `/api/questions/${encodeURIComponent(questionId)}`,
  );

  return data;
}
