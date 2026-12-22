import { GetAccountResponse } from "../types/account";

export async function fetchAccount(): Promise<GetAccountResponse> {
  const response = await fetch("/api/account");

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message ?? "Failed to fetch account data.");
  }

  return result;
}
