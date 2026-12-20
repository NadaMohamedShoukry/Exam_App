import "server-only";
import {
  GetDiplomaByIdResponse,
  GetDiplomasParams,
  GetDiplomasResponse,
} from "../types/diplomas";
import { createAxiosApiClient } from "@/shared/lib/api/axios.api";

export async function getDiplomas(
  accessToken: string,
  params: GetDiplomasParams,
) {
  const api = createAxiosApiClient(accessToken);

  const response = await api.get<GetDiplomasResponse>("api/diplomas", {
    params,
  });

  return response.data;
}

export async function getDiplomaById(
  accessToken: string,
  diplomaId: string,
): Promise<GetDiplomaByIdResponse> {
  const api = createAxiosApiClient(accessToken);

  const response = await api.get<GetDiplomaByIdResponse>(
    `/diplomas/${encodeURIComponent(diplomaId)}`,
  );

  return response.data;
}
