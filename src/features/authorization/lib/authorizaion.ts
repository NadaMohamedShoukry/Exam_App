import "server-only";

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { hasPermission, type Permission } from "../rbac/rbac";
import { authOptions } from "@/features/authentication/lib/options/auth.options";
import { IRole } from "@/features/authentication/lib/types/auth";

// Get the currently authenticated user
export async function getSessionUser() {
  const session = await getServerSession(authOptions);

  return session?.user ?? null;
}

// Protect a route based on user role
export async function requireRole(...roles: IRole[]) {
  const user = await getSessionUser();

  if (!user) {
    redirect("/");
  }

  if (!roles.includes(user.role)) {
    redirect(user.role === "ADMIN" ? "/admin" : "/dashboard");
  }

  return user;
}

// Protect an operation or page based on permission
export async function requirePermission(permission: Permission) {
  const user = await getSessionUser();

  if (!user) {
    redirect("/");
  }

  if (!hasPermission(user.role, permission)) {
    redirect("/unauthorized");
  }

  return user;
}
