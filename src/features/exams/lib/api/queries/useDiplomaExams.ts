"use client";

import { useQuery } from "@tanstack/react-query";

import type { GetExamsParams } from "../../types/exams";
import { fetchDiplomaExams } from "../exams.query";

function useDiplomaExams(params: GetExamsParams) {
  return useQuery({
    queryKey: ["diploma-exams", "list", params],
    queryFn: () => fetchDiplomaExams(params),
    // enabled: Boolean(diplomaId),
    placeholderData: (previousData) => previousData,
  });
}

export default useDiplomaExams;
