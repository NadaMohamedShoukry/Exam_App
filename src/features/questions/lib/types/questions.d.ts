export interface IAnswer {
  id: string;
  text: string;
}

export interface IQuestion {
  id: string;
  text: string;
  examId: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  answers: IAnswer[];
}

export interface IGetExamQuestionsResponse {
  status: boolean;
  code: number;
  payload: { questions: IQuestion[] };
}

export interface IGetQuestionByIdResponse {
  status: boolean;
  code: number;
  payload: { question: IQuestionResponse };
}

export interface IAnswerRequest {
  text: string;
  isCorrect: boolean;
}

export interface ISaveQuestionRequest {
  text: string;
  answers: IAnswerRequest[];
}
export interface ISaveQuestionIdInBodyRequest {
  text: string;
  questionId: string;
  answers: IAnswerRequest[];
}
export interface IAnswerResponse {
  id: string;
  text: string;
  questionId: string;
  isCorrect: boolean;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IQuestionResponse {
  id: string;
  text: string;
  examId: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  answers: IAnswerResponse[];
}

export interface ISaveQuestionResponse {
  status: boolean;
  code: number;
  payload: {
    question: IQuestionResponse;
  };
}

export interface IBulkAnswerValues {
  text: string;
  isCorrect: boolean;
}

export interface IBulkQuestionValues {
  text: string;
  answers: BulkAnswerValues[];
}

export interface ICreateBulkQuestionsRequest {
  questions: IBulkQuestionValues[];
}
export interface ICreateBulkQuestionsResponse {
  status: boolean;
  code: number;
  payload: {
    questions: IQuestionResponse[];
    count: number;
  };
}

export interface IDeleteQuestionResponse {
  message: string;
}
