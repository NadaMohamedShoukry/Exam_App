"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import type { GetExamsParams } from "../../types/exams";
import { fetchDiplomaExams } from "../exams.query";

// remove page because we will detect it through code
type InfiniteDiplomaExamsParams = Omit<GetExamsParams, "page">;

function useInfiniteDiplomaExams(params: InfiniteDiplomaExamsParams) {
  const queryParams = { limit: 12, ...params };

  return useInfiniteQuery({
    queryKey: ["diploma-exams", "infinite", queryParams],
    queryFn: ({ pageParam }) =>
      fetchDiplomaExams({
        ...queryParams,
        page: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.payload.metadata;

      return page < totalPages ? page + 1 : undefined;
    },
    // enabled: Boolean(diplomaId),
  });
}

export default useInfiniteDiplomaExams;
