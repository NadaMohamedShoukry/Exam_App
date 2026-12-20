"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import type { GetDiplomasParams } from "../../types/diplomas";
import { fetchDiplomas } from "../diplomas.query";

type InfiniteDiplomasParams = Omit<GetDiplomasParams, "page">;

function useInfiniteDiplomas(params: InfiniteDiplomasParams = {}) {
  const queryParams = {
    limit: 12,
    ...params,
  };

  return useInfiniteQuery({
    queryKey: ["diplomas", "infinite", queryParams],

    queryFn: ({ pageParam }) =>
      fetchDiplomas({
        ...queryParams,
        page: pageParam,
      }),

    initialPageParam: 1,

    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.payload.metadata;

      return page < totalPages ? page + 1 : undefined;
    },
  });
}

export default useInfiniteDiplomas;
