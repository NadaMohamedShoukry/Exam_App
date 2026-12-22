import "server-only";

import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
import { GetAccountResponse, UpdateAccountRequest } from "../types/account";

export async function getAccount(accessToken: string) {
  const api = createAxiosApiClient(accessToken);

  const response = await api.get<GetAccountResponse>("/api/users/profile");

  return response.data;
}

export async function updateAccount(
  accessToken: string,
  userData: UpdateAccountRequest,
) {
  const api = createAxiosApiClient(accessToken);

  const response = await api.patch("api/users/profile", userData);
  console.log(response.data);
  return response.data;
}
