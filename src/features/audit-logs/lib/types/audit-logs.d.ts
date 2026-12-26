export type AuditCategory = "DIPLOMA" | "EXAM" | "QUESTION" | "USER" | "SYSTEM";
export type AuditAction =
  "CREATE" | "UPDATE" | "DELETE" | "SET_IMMUTABLE" | "SEED_DATA";
export type AuditSortBy = "action" | "user" | "entity" | "createdAt";

export interface IAuditLog {
  id: string;
  createdAt: string;
  actorUserId: string;
  actorUsername: string;
  actorEmail: string;
  actorRole: string;
  category: AuditCategory;
  action: AuditAction;
  entityType: string;
  entityId: string;
  metadata: Record<string, unknown>;
  ipAddress: string;
  userAgent: string;
  httpMethod: string;
  path: string;
}

export interface IGetAuditLogsParams {
  page?: number;
  limit?: number;
  category?: AuditCategory;
  action?: AuditAction;
  actorUserId?: string;
  search?: string;
  sortBy?: AuditSortBy;
  sortOrder?: "asc" | "desc";
}

export interface IGetAuditLogsResponse {
  status: boolean;
  code: number;
  payload: {
    data: IAuditLog[];
    metadata: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}
export interface IGetAuditLogResponse {
  status: boolean;
  code: number;
  payload: {
    auditLog: IAuditLog;
  };
}
export interface IDeleteAuditLogsResponse {
  status: boolean;
  code: number;
  payload: {
    deletedCount: number;
  };
}

export interface IDeleteOneAuditLogResponse {
  status: boolean;
  code: number;
  message: string;
}
