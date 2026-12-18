"use client";

import { useSession } from "next-auth/react";
import type { ReactNode } from "react";

import { getPermissions, hasPermission, type Permission } from "./rbac";

// Check whether the current user has a specific permission
export function usePermission(permission: Permission): boolean {
  const { data: session, status } = useSession();

  if (status !== "authenticated" || !session?.user?.role) {
    return false;
  }

  return hasPermission(session.user.role, permission);
}

// Get all permissions assigned to the current user
export function usePermissions(): readonly Permission[] {
  const { data: session, status } = useSession();

  if (status !== "authenticated" || !session?.user?.role) {
    return [];
  }

  return getPermissions(session.user.role);
}

// Conditionally render content based on permissions
interface CanProps {
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
}

export function Can({ permission, children, fallback = null }: CanProps) {
  const allowed = usePermission(permission);

  return allowed ? children : fallback;
}
