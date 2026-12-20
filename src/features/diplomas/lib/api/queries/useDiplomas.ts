"use client";

import { useQuery } from "@tanstack/react-query";

import type { GetDiplomasParams } from "../../types/diplomas";
import { fetchDiplomas } from "../diplomas.query";

function useDiplomas(params: GetDiplomasParams = {}) {
  return useQuery({
    queryKey: ["diplomas", "list", params],

    queryFn: () => fetchDiplomas(params),

    placeholderData: (previousData) => previousData,
  });
}

export default useDiplomas;
