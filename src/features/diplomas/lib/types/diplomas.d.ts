import { Exam } from "@/features/exams/lib/types/exams";

export interface Diploma {
  id: string;
  title: string;
  description: string;
  image: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  exams?: Exam[];
}

export interface PaginationMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface GetDiplomasResponse {
  status: boolean;
  code: number;
  payload: {
    data: Diploma[];
    metadata: PaginationMetadata;
  };
}

export interface GetDiplomasParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: string;
  immutable?: boolean;
  search?: string; // Diploma title and description
}

export interface GetDiplomaByIdResponse {
  payload: { diploma: Diploma };
}

export interface SaveDiplomaRequest {
  title: string;
  description: string;
  image: string;
}

export interface SaveDiplomaResponse {
  status: boolean;
  code: number;
  payload: {
    diploma: Diploma;
  };
}

export interface DeleteDiplomaResponse {
  message: string;
}
