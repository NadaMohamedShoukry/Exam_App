import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
import {
  IGetSubmissionByIdResponse,
  ISubmissionResponse,
  ISubmitExamRequest,
} from "../types/submission";

export async function submitExamResults(
  accessToken: string,
  examResults: ISubmitExamRequest,
) {
  const api = createAxiosApiClient(accessToken);

  const response = await api.post<ISubmissionResponse>(
    "/api/submissions",
    examResults,
  );
  console.log(response.data);
  return response.data;
}

export async function getSubmissionById(
  accessToken: string,
  submissionId: string,
) {
  const api = createAxiosApiClient(accessToken);

  const response = await api.get<IGetSubmissionByIdResponse>(
    `/api/submissions/${submissionId}`,
  );
  console.log(response.data);
  return response.data;
}

//TODO: add pagination and exam id
// export async function getSubmissions(accessToken: string) {
//   const api = createAxiosApiClient(accessToken);

//   const response = await api.get<ISubmissionResponse>("/api/submissions");
//   console.log(response.data);
//   return response.data;
// }
