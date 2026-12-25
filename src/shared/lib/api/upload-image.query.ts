import { IUploadResponse } from "../types/upload-image";

export async function sendImage(file: File): Promise<IUploadResponse> {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch("/api/upload", { method: "POST", body: formData });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? "Upload failed");

  return data;
}
