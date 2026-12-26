import axios from "axios";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { getAuditLogById } from "@/features/audit-logs/lib/api/audit-logs.api";
import { hasPermission } from "@/features/authorization/rbac/rbac";

interface RouteContext {
  params: Promise<{
    logId: string;
  }>;
}
export async function GET(request: NextRequest, { params }: RouteContext) {
  const { logId } = await params;

  // 1. Authenticate and authorize
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token?.token || !token.role) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  if (!hasPermission(token.role, "auditLogs:view-one")) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  // 2. request sent to Express
  try {
    const auditLogs = await getAuditLogById(token.token, logId);
    return NextResponse.json(auditLogs);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data ?? { message: "Could not load audit log" },
        { status: error.response?.status ?? 500 },
      );
    }
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
