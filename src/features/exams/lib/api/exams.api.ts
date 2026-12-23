import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
import {
  IGetExamByIdResponse,
  IGetExamsParams,
  IGetExamsResponse,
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
