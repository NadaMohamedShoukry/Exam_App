import { IRole } from "@/features/authentication/lib/types/auth";

export const PERMISSIONS = [
  // Diplomas
  "diplomas:view",
  "diplomas:create",
  "diplomas:update",
  "diplomas:delete",
  "diplomas:view-one",

  // Exams
  "exams:view",
  "exams:view-one",
  "exams:create",
  "exams:update",
  "exams:delete",

  // Questions
  "questions:view",
  "questions:view-one",
  "questions:create-one",
  "questions:create-multi",
  "questions:update",
  "questions:delete",

  // Submitions
  "submitions:view-all",
  "submitions:submit",
  "submitions:view-own-submition",

  // Answers
  "answers:view-all",
  "answers:submit",
  "answers:view-own-results",

  // Users
  "users:view",

  // Audit Logs
  "auditLogs:view",
  "auditLogs:view-one",
  "auditLogs:delete",
  "auditLogs:delete-one",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

const ROLE_PERMISSIONS = {
  USER: [
    "diplomas:view",
    "diplomas:view-one",
    "exams:view",
    "exams:view-one",
    "questions:view",
    "questions:view-one",
    "answers:submit",
    "answers:view-own-results",
    "submitions:view-all",
    "submitions:submit",
    "submitions:view-own-submition",
  ],

  ADMIN: [
    "diplomas:view",
    "diplomas:view-one",
    "diplomas:create",
    "diplomas:update",
    "diplomas:delete",
    "exams:view",
    "exams:view-one",
    "exams:create",
    "exams:update",
    "exams:delete",
    "questions:view",
    "questions:view-one",
    "questions:create-one",
    "questions:create-multi",
    "questions:update",
    "questions:delete",
    "answers:view-all",
    "users:view",
    "auditLogs:view",
    "auditLogs:view-one",
  ], //Permission is automatically inferred from PERMISSIONS.

  SUPER_ADMIN: [
    "diplomas:view",
    "diplomas:view-one",
    "diplomas:create",
    "diplomas:update",
    "diplomas:delete",
    "exams:view",
    "exams:view-one",
    "exams:create",
    "exams:update",
    "exams:delete",
    "questions:view",
    "questions:view-one",
    "questions:create-one",
    "questions:create-multi",
    "questions:update",
    "questions:delete",
    "answers:view-all",
    "users:view",
    "auditLogs:view",
    "auditLogs:view-one",
    "auditLogs:delete",
    "auditLogs:delete-one",
  ], //Permission is automatically inferred from PERMISSIONS.
} as const satisfies Record<IRole, readonly Permission[]>;

// Get all permissions assigned to a role
export function getPermissions(role: IRole): readonly Permission[] {
  return ROLE_PERMISSIONS[role];
}

// Check whether a role has a specific permission
export function hasPermission(role: IRole, permission: Permission): boolean {
  return getPermissions(role).includes(permission);
}
