import { IRole } from "@/features/authentication/lib/types/auth";

export function getDashboardRoute(role: IRole) {
  return role === "ADMIN" ? "/admin" : "/dashboard";
}
