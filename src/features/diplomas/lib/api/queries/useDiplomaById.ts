"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchDiplomaById } from "../diplomas.query";
function useDiplomaById(diplomaId: string) {
  console.log("inside hook", diplomaId);
  return useQuery({
    queryKey: ["diplomas", "detail", diplomaId],
    queryFn: () => fetchDiplomaById(diplomaId),
    // enabled: Boolean(diplomaId),
  });
}

export default useDiplomaById;
