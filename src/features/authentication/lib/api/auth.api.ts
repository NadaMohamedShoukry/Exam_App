import "server-only";
import { ICreateAccountRequest, ICreateAccountResponse } from "../types/auth";
import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
export async function createAccount(credentials: ICreateAccountRequest) {
  const api = createAxiosApiClient();
  const res = await api.post<ICreateAccountResponse>(
    "/api/auth/send-email-verification",
    credentials,
  );
  return res.data;
}
