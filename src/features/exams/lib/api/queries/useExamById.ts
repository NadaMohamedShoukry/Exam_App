"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchExamById } from "../exams.query";

function useExamById(examId: string) {
  console.log("inside hook", examId);
  return useQuery({
    queryKey: ["exam", examId],
    queryFn: () => fetchExamById(examId),
    // enabled: Boolean(diplomaId),
  });
}

export default useExamById;
