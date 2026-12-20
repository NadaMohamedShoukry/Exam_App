export interface GetExamsParams {
  diplomaId: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: string;
  immutable?: boolean;
  search?: string;
}
export interface PaginationMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
export interface Exam {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: number;
  questionsCount: number;
  diplomaId: string;
  diploma: {
    id: string;
    title: string;
  };
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface GetExamsResponse {
  payload: {
    data: Exam[];
    metadata: PaginationMetadata;
  };
}
