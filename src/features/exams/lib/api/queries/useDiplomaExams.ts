"use client";

import { useQuery } from "@tanstack/react-query";

import type { IGetExamsParams } from "../../types/exams";
import { fetchDiplomaExams } from "../exams.query";

function useDiplomaExams(params: IGetExamsParams) {
  return useQuery({
    queryKey: ["diploma-exams", "list", params],
    queryFn: () => fetchDiplomaExams(params),
    // enabled: Boolean(diplomaId),
    placeholderData: (previousData) => previousData,
  });
}

export default useDiplomaExams;
