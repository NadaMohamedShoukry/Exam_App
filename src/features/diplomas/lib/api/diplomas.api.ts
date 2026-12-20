import "server-only";
import { GetDiplomasParams, GetDiplomasResponse } from "../types/diplomas";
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
