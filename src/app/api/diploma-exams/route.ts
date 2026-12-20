import { hasPermission } from "@/features/authorization/rbac/rbac";
import { getDiplomaExams } from "@/features/exams/lib/api/exams.api";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token?.token || !token.role) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (!hasPermission(token.role, "exams:view")) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const searchParams = request.nextUrl.searchParams;

    const diplomaId = searchParams.get("diplomaId") ?? "";

    const params = {
      diplomaId,
      page: searchParams.has("page")
        ? Number(searchParams.get("page"))
        : undefined,
      limit: searchParams.has("limit")
        ? Number(searchParams.get("limit"))
        : undefined,
      sortBy: searchParams.get("sortBy") ?? undefined,
      sortOrder: searchParams.get("sortOrder") ?? undefined,
      immutable: searchParams.has("immutable")
        ? searchParams.get("immutable") === "true"
        : undefined,
      search: searchParams.get("search") ?? undefined,
    };

    if (!diplomaId) {
      return NextResponse.json(
        { message: "Diploma ID is required" },
        { status: 400 },
      );
    }

    const result = await getDiplomaExams(token.token, params);
    console.log("result exams", result);
    return NextResponse.json(result);
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Failed to fetch exams" },
      { status: 500 },
    );
  }
}
