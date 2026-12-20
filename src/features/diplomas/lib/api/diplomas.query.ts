import {
  GetDiplomaByIdResponse,
  GetDiplomasParams,
  GetDiplomasResponse,
} from "../types/diplomas";

export async function fetchDiplomas(
  params: GetDiplomasParams,
): Promise<GetDiplomasResponse> {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    // To include immutable value when it is equal to false
    if (value !== undefined && value !== null) {
      searchParams.set(key, String(value));
    }
  });

  const response = await fetch(`/api/diplomas?${searchParams}`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message ?? "Failed to fetch diplomas");
  }

  return result;
}

export async function fetchDiplomaById(
  diplomaId: string,
): Promise<GetDiplomaByIdResponse> {
  console.log("before");
  const response = await fetch(
    `/api/diplomas/${encodeURIComponent(diplomaId)}`,
  );
  console.log("after");
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message ?? "Failed to fetch diploma");
  }
  console.log(result);
  return result;
}
