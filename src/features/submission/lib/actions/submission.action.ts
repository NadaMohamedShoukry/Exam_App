"use server";
import { getServerSession } from "next-auth";
import { ISubmitExamRequest } from "../types/submission";
import { authOptions } from "@/features/authentication/lib/options/auth.options";
import { getAccessToken } from "@/features/authorization/lib/get-access-token";
import { submitExamResults } from "../api/submission.api";

export async function submitExamResultsAction(examResults: ISubmitExamRequest) {
  try {
    //  Authenticated or not
    const session = await getServerSession(authOptions);

    const sessionToken = await getAccessToken();

    if (!session?.user || !sessionToken) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }

    // Sending request to api function
    const response = await submitExamResults(sessionToken, examResults);
    return {
      success: true,
      data: response,
      message: "Exam submitted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to submit exam.",
    };
  }
}
