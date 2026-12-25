// app/api/upload/route.ts
import axios from "axios";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { hasPermission } from "@/features/authorization/rbac/rbac";
import { uploadImage } from "@/shared/lib/api/upload-image.api";

export async function POST(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token?.token || !token.role) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  if (
    !hasPermission(token.role, "diplomas:create") &&
    !hasPermission(token.role, "diplomas:update")
  ) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  try {
    const response = await uploadImage(token.token, await request.formData());
    return NextResponse.json(response);
  } catch (error) {
    const status = axios.isAxiosError(error)
      ? (error.response?.status ?? 500)
      : 500;
    return NextResponse.json({ message: "Upload failed" }, { status });
  }
}
