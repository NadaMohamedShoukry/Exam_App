import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
import {
  IGetExamByIdResponse,
  IGetExamsParams,
  IGetExamsResponse,
  ISaveExamRequest,
  ISaveExamResponse,
} from "../types/exams";

export async function getDiplomaExams(
  accessToken: string,
  params: IGetExamsParams,
): Promise<IGetExamsResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("Inside diploma exams ");
  const response = await api.get<IGetExamsResponse>(`api/exams`, {
    params,
  });
  console.log("response.data");
  return response.data;
}

export async function getExamById(
  accessToken: string,
  examId: string,
): Promise<IGetExamByIdResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get exam id ");
  const response = await api.get<IGetExamByIdResponse>(
    `api/exams/${encodeURIComponent(examId)}`,
  );
  console.log(response.data);
  return response.data;
}

export async function createExam(
  accessToken: string,
  exam: ISaveExamRequest,
): Promise<ISaveExamResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get diploma id ");
  const response = await api.post<ISaveExamResponse>(`api/exams/`, exam);
  console.log(response.data);
  return response.data;
}

export async function editExam(
  accessToken: string,
  examId: string,
  exam: ISaveExamRequest,
): Promise<ISaveExamResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get diploma id ");
  const response = await api.put<ISaveExamResponse>(
    `api/exams/${encodeURIComponent(examId)}`,
    exam,
  );
  console.log(response.data);
  return response.data;
}

export async function deleteExam(
  accessToken: string,
  examId: string,
): Promise<IDeleteExamResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get diploma id ");
  const response = await api.delete<IDeleteExamResponse>(
    `api/exams/${encodeURIComponent(examId)}`,
  );
  console.log(response.data);
  return response.data;
}

export interface IDeleteExamResponse {
  message: string;
}
