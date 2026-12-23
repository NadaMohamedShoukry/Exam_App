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
  payload: { question: IQuestion };
}
