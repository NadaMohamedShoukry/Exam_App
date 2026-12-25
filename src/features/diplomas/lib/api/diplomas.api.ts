import "server-only";
import {
  DeleteDiplomaResponse,
  GetDiplomaByIdResponse,
  GetDiplomasParams,
  GetDiplomasResponse,
  SaveDiplomaRequest,
  SaveDiplomaResponse,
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
  console.log("inside get diploma id ");
  const response = await api.get<GetDiplomaByIdResponse>(
    `api/diplomas/${encodeURIComponent(diplomaId)}`,
  );
  console.log(response.data);
  return response.data;
}

export async function createDiploma(
  accessToken: string,
  diploma: SaveDiplomaRequest,
): Promise<SaveDiplomaResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get diploma id ");
  const response = await api.post<SaveDiplomaResponse>(
    `api/diplomas/`,
    diploma,
  );
  console.log(response.data);
  return response.data;
}

export async function editDiploma(
  accessToken: string,
  diplomaId: string,
  diploma: SaveDiplomaRequest,
): Promise<SaveDiplomaResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get diploma id ");
  const response = await api.put<SaveDiplomaResponse>(
    `api/diplomas/${encodeURIComponent(diplomaId)}`,
    diploma,
  );
  console.log(response.data);
  return response.data;
}

export async function deleteDiploma(
  accessToken: string,
  diplomaId: string,
): Promise<DeleteDiplomaResponse> {
  const api = createAxiosApiClient(accessToken);
  console.log("inside get diploma id ");
  const response = await api.delete<DeleteDiplomaResponse>(
    `api/diplomas/${encodeURIComponent(diplomaId)}`,
  );
  console.log(response.data);
  return response.data;
}
