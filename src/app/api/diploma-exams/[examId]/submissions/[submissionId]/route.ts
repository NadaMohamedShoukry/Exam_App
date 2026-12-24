import { hasPermission } from "@/features/authorization/rbac/rbac";
import { getSubmissionById } from "@/features/submission/lib/api/submission.api";

import axios from "axios";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

interface RouteContext {
  params: Promise<{ submissionId: string }>;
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

    if (!hasPermission(token.role, "submitions:view-own-submition")) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const { submissionId } = await params;
    if (!submissionId) {
      return NextResponse.json(
        { message: "Submission ID is required" },
        { status: 400 },
      );
    }

    const result = await getSubmissionById(token.token, submissionId);

    return NextResponse.json(result);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data ?? { message: "Failed to fetch exam result" },
        { status: error.response?.status ?? 500 },
      );
    }

    return NextResponse.json(
      { message: "Something went wrong." },
      { status: 500 },
    );
  }
}
