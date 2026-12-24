export interface IAnswerRequest {
  questionId: string;
  answerId: string;
}
export interface ISubmitExamRequest {
  examId: string;
  answers: IAnswerRequest[];
  startedAt: string;
}

export interface ISubmissionExam {
  id: string;
  title: string;
  duration: number;
}

export interface ISubmission {
  id: string;
  userId: string;
  examId: string;
  examTitle: string;
  exam: ISubmissionExam;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  startedAt: string;
  submittedAt: string;
  createdAt: string;
  updatedAt: string;
}
export interface ISelectedAnswer {
  id: string;
  text: string;
}
export interface IAnswerAnalytics {
  questionId: string;
  questionText: string;
  selectedAnswer: ISelectedAnswer | null;
  isCorrect: boolean;
  correctAnswer: ISelectedAnswer;
}
export interface ISubmissionPayload {
  submission: ISubmission;
  analytics: IAnswerAnalytics[];
}

export interface ISubmissionResponse {
  status: boolean;
  code: number;
  payload: ISubmissionPayload;
}

export interface IGetSubmissionByIdResponse {
  status: boolean;
  code: number;
  payload: ISubmissionPayload;
}
