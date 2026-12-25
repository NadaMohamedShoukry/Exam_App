import { IUploadResponse } from "../types/upload-image";
import { createAxiosApiClient } from "./axios.api";

export async function uploadImage(accessToken: string, formData: FormData) {
  const api = createAxiosApiClient(accessToken);
  const response = await api.post<IUploadResponse>("api/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}
