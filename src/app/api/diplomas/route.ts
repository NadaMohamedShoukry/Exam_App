import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { hasPermission } from "@/features/authorization/rbac/rbac";
import { getDiplomas } from "../../../features/diplomas/lib/api/diplomas.api";
import axios from "axios";

export async function GET(request: NextRequest) {
  try {
    // Get the token
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    // If user is not logged in
    if (!token?.token || !token.role) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (!hasPermission(token.role, "diplomas:view")) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page") ?? 1);
    const limit = Number(searchParams.get("limit") ?? 12);
    const search = searchParams.get("search") ?? undefined;
    const immutableParam = searchParams.get("immutable"); // "true", "false" or null
    const immutable =
      immutableParam === null ? undefined : immutableParam === "true";
    const sortBy = searchParams.get("sortBy") ?? undefined;
    const sortOrder = searchParams.get("sortOrder") ?? undefined;

    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1
    ) {
      return NextResponse.json(
        { message: "Invalid pagination parameters" },
        { status: 400 },
      );
    }

    const response = await getDiplomas(token.token, {
      page,
      limit,
      search,
      immutable,
      sortBy,
      sortOrder,
    });

    return NextResponse.json(response);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data ?? {
          message: "Unable to fetch diplomas",
        },
        {
          status: error.response?.status ?? 500,
        },
      );
    }

    console.error("Get diplomas failed:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
    // console.error("Get diplomas failed:", error);

    // return NextResponse.json(
    //   { message: "Unable to fetch diplomas" },
    //   { status: 500 },
    // );
  }
}
