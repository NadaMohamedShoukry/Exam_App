import {
  IGetExamByIdResponse,
  IGetExamsParams,
  IGetExamsResponse,
} from "../types/exams";

export async function fetchDiplomaExams(
  params: IGetExamsParams,
): Promise<IGetExamsResponse> {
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

export async function fetchExamById(
  examId: string,
): Promise<IGetExamByIdResponse> {
  console.log("before");
  const response = await fetch(
    `/api/diploma-exams/${encodeURIComponent(examId)}`,
  );
  console.log("after");
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message ?? "Failed to fetch exam");
  }
  console.log(result);
  return result;
}
