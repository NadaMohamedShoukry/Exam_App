import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
import { GetExamsParams, GetExamsResponse } from "../types/exams";

export async function getDiplomaExams(
  accessToken: string,
  params: GetExamsParams,
): Promise<GetExamsResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("Inside diploma exams ");
  const response = await api.get<GetExamsResponse>(`api/exams`, {
    params,
  });
  console.log("response.data");
  return response.data;
}
