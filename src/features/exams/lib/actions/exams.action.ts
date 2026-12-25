"use server";

import { getServerSession } from "next-auth";
import { hasPermission } from "@/features/authorization/rbac/rbac";

import { getAccessToken } from "@/features/authorization/lib/get-access-token";
import { authOptions } from "@/features/authentication/lib/options/auth.options";
import { ISaveExamRequest } from "../types/exams";
import { createExam, deleteExam, editExam } from "../api/exams.api";
import { examSchema } from "../schemas/exams.schema";

export async function saveExamAction(
  values: ISaveExamRequest,
  examId?: string,
) {
  // 1. is this user allowed?
  const session = await getServerSession(authOptions);
  const token = await getAccessToken();
  const permission = examId ? "exams:update" : "exams:create";

  if (
    !token ||
    !session?.user.role ||
    !hasPermission(session.user.role, permission)
  ) {
    return { success: false, message: "You are not allowed to do this" };
  }

  // 2. is the data valid?
  const result = examSchema.safeParse(values);
  if (!result.success) return { success: false, message: "Invalid data" };

  // 3. send it to Express
  try {
    if (examId) {
      await editExam(token, examId, result.data);
    } else {
      await createExam(token, result.data);
    }

    return { success: true, message: "Exam saved successfully" };
  } catch {
    return { success: false, message: "Could not save the exam" };
  }
}

export async function deleteExamAction(examId: string) {
  // 1. is this user allowed?
  const session = await getServerSession(authOptions);
  const token = await getAccessToken();
  const permission = "exams:delete";

  if (
    !token ||
    !session?.user.role ||
    !hasPermission(session.user.role, permission)
  ) {
    return { success: false, message: "You are not allowed to do this" };
  }

  // 2. send it to Express
  try {
    const res = await deleteExam(token, examId);

    return {
      success: true,
      message: res.message || "Exam deleted successfully",
    };
  } catch {
    return { success: false, message: "Could not delete the exam" };
  }
}
