import "server-only";

import { IGetAdminUsersParams, IGetAdminUsersResponse } from "../types/users";
import { createAxiosApiClient } from "@/shared/lib/api/axios.api";

export async function getAdminUsers(
  accessToken: string,
  params: IGetAdminUsersParams,
): Promise<IGetAdminUsersResponse> {
  const api = createAxiosApiClient(accessToken);

  const { data } = await api.get<IGetAdminUsersResponse>("/api/admin/users", {
    params,
  });

  return data;
}
