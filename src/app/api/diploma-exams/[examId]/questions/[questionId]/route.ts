import { hasPermission } from "@/features/authorization/rbac/rbac";
import { getQuestionsById } from "@/features/questions/lib/api/questions.api";

import axios from "axios";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

interface RouteContext {
  params: Promise<{ questionId: string }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token?.token || !token.role) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (!hasPermission(token.role, "questions:view-one")) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const { questionId } = await params;
    if (!questionId) {
      return NextResponse.json(
        { message: "Question ID is required" },
        { status: 400 },
      );
    }

    const result = await getQuestionsById(token.token, questionId);

    return NextResponse.json(result);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data ?? { message: "Failed to fetch exam" },
        { status: error.response?.status ?? 500 },
      );
    }

    return NextResponse.json(
      { message: "Something went wrong." },
      { status: 500 },
    );
  }
}
