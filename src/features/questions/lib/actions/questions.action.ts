"use server";

import { ISaveExamRequest } from "@/features/exams/lib/types/exams";
import {
  createBulkQuestions,
  createQuestion,
  deleteQuestion,
  updateQuestion,
} from "../api/questions.api";
import { getServerSession } from "next-auth";
import { authOptions } from "@/features/authentication/lib/options/auth.options";
import { getAccessToken } from "@/features/authorization/lib/get-access-token";
import { hasPermission } from "@/features/authorization/rbac/rbac";
import { questionSchema, questionsSchema } from "../schemas/questions.schema";
import {
  ICreateBulkQuestionsRequest,
  ISaveQuestionRequest,
} from "../types/questions";

export async function saveQuestionAction(
  values: ISaveQuestionRequest,
  examId: string,
  questionId?: string,
) {
  // 1. is this user allowed?
  const session = await getServerSession(authOptions);
  const token = await getAccessToken();
  const permission = questionId ? "questions:update" : "questions:create-one";

  if (
    !token ||
    !session?.user.role ||
    !hasPermission(session.user.role, permission)
  ) {
    return { success: false, message: "You are not allowed to do this" };
  }
  //2-validation
  const result = questionSchema.safeParse(values);
  if (!result.success) return { success: false, message: "Invalid data" };

  try {
    if (questionId) await updateQuestion(token, questionId, result.data);
    else await createQuestion(token, examId, result.data);
    return { success: true, message: "Question saved" };
  } catch {
    return { success: false, message: "Could not save the question" };
  }
}

export async function createBulkQuestionsAction(
  values: ICreateBulkQuestionsRequest,
  examId: string,
) {
  // 1. is this user allowed?
  const session = await getServerSession(authOptions);
  const token = await getAccessToken();
  const permission = "questions:create-multi";

  if (
    !token ||
    !session?.user.role ||
    !hasPermission(session.user.role, permission)
  ) {
    return { success: false, message: "You are not allowed to do this" };
  }

  // 2- validation
  const result = questionsSchema.safeParse(values);
  if (!result.success) return { success: false, message: "Invalid data" };

  try {
    await createBulkQuestions(token, examId, result.data);
    return { success: true, message: "Questions saved" };
  } catch {
    return { success: false, message: "Could not save the questions" };
  }
}

export async function deleteQuestionAction(questionId: string) {
  // 1. is this user allowed?
  const session = await getServerSession(authOptions);
  const token = await getAccessToken();
  const permission = "questions:delete";

  if (
    !token ||
    !session?.user.role ||
    !hasPermission(session.user.role, permission)
  ) {
    return { success: false, message: "You are not allowed to do this" };
  }

  // 2. send it to Express
  try {
    const res = await deleteQuestion(token, questionId);

    return {
      success: true,
      message: res.message || "Question deleted successfully",
    };
  } catch {
    return { success: false, message: "Could not delete the question" };
  }
}
