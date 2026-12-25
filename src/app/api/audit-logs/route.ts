import axios from "axios";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { getAuditLogs } from "@/features/audit-logs/lib/api/audit-logs.api";
import { hasPermission } from "@/features/authorization/rbac/rbac";
import { IGetAuditLogsParams } from "@/features/audit-logs/lib/types/audit-logs";

export async function GET(request: NextRequest) {
  // 1. Authenticate and authorize
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token?.token || !token.role) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  if (!hasPermission(token.role, "auditLogs:view")) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
  // 2. read the params from the URL (empty ones become undefined)
  const query = request.nextUrl.searchParams;
  const read = (key: string) => query.get(key) || undefined;

  const params: IGetAuditLogsParams = {
    page: Number(read("page") ?? 1),
    limit: Number(read("limit") ?? 20),
    category: read("category") as IGetAuditLogsParams["category"],
    action: read("action") as IGetAuditLogsParams["action"],
    actorUserId: read("actorUserId"),
    search: read("search"),
    sortBy: read("sortBy") as IGetAuditLogsParams["sortBy"],
    sortOrder: read("sortOrder") as IGetAuditLogsParams["sortOrder"],
  };

  // 3. request sent to Express
  try {
    const auditLogs = await getAuditLogs(token.token, params);
    return NextResponse.json(auditLogs);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data ?? { message: "Could not load audit logs" },
        { status: error.response?.status ?? 500 },
      );
    }
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
