import { IGetAdminUsersParams, IGetAdminUsersResponse } from "../types/users";

export async function fetchUsers(
  params: IGetAdminUsersParams,
): Promise<IGetAdminUsersResponse> {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  const response = await fetch(`/api/users?${searchParams.toString()}`);

  const result = await response.json();

  if (!response.ok) {
    console.error("Admin users API error:", result);

    throw new Error(result.message ?? "Failed to fetch users");
  }

  return result;
}
