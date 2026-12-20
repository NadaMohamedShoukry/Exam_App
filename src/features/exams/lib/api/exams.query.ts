import { GetExamsParams, GetExamsResponse } from "../types/exams";

export async function fetchDiplomaExams(
  params: GetExamsParams,
): Promise<GetExamsResponse> {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.set(key, String(value));
    }
  });

  const response = await fetch(`/api/diploma-exams?${searchParams}`);

  const result = await response.json();

  if (!response.ok) {
    console.error("Diploma exams API error:", result);
    throw new Error(result.message ?? "Failed to fetch exams");
  }

  return result;
}
