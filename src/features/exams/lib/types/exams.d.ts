export interface IGetExamsParams {
  diplomaId?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: string;
  immutable?: boolean;
  search?: string;
}
export interface IPaginationMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
export interface IExam {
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
export interface IGetExamsResponse {
  payload: {
    data: IExam[];
    metadata: PaginationMetadata;
  };
}

export interface IExamDiploma {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface IExamDetails {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: number;
  diplomaId: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  diploma: ExamDiploma;
  questionsCount: number;
}

export interface IGetExamByIdResponse {
  status: boolean;
  code: number;
  payload: {
    exam: IExamDetails;
  };
}

export interface ISaveExamRequest {
  title: string;
  description: string;
  image: string;
  duration: number;
  diplomaId: string;
}

export interface ISaveExamResponse {
  status: boolean;
  code: number;
  payload: {
    exam: IExamDetails;
  };
}
