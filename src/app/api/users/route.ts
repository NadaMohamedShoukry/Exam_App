import { hasPermission } from "@/features/authorization/rbac/rbac";
import { getAdminUsers } from "@/features/users/lib/api/users.api";
import { IGetAdminUsersParams } from "@/features/users/lib/types/users";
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

    if (!hasPermission(token.role, "users:view")) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const searchParams = request.nextUrl.searchParams;

    const params: IGetAdminUsersParams = {
      page: searchParams.has("page")
        ? Number(searchParams.get("page"))
        : undefined,

      limit: searchParams.has("limit")
        ? Number(searchParams.get("limit"))
        : undefined,

      role:
        (searchParams.get("role") as IGetAdminUsersParams["role"]) ?? undefined,

      immutable: searchParams.has("immutable")
        ? searchParams.get("immutable") === "true"
        : undefined,

      sortBy:
        (searchParams.get("sortBy") as IGetAdminUsersParams["sortBy"]) ??
        undefined,

      sortOrder:
        (searchParams.get("sortOrder") as IGetAdminUsersParams["sortOrder"]) ??
        undefined,

      search: searchParams.get("search") ?? undefined,
    };

    const result = await getAdminUsers(token.token, params);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Get admin users API error:", error);

    return NextResponse.json(
      { message: "Failed to fetch users" },
      { status: 500 },
    );
  }
}
