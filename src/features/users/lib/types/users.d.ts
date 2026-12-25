export type IUserRole = "USER" | "ADMIN" | "SUPER_ADMIN";

export type IUserSortBy = "username" | "email" | "role" | "createdAt";

export type IUserSortOrder = "asc" | "desc";

export interface IAdminUser {
  id: string;
  username: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  profilePhoto: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: IUserRole;
  createdAt: string;
  updatedAt: string;
}

export interface IPaginationMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface IGetAdminUsersResponse {
  status: boolean;
  code: number;
  payload: {
    data: IAdminUser[];
    metadata: IPaginationMetadata;
  };
}

export interface IGetAdminUsersParams {
  page?: number;
  limit?: number;
  role?: IUserRole;
  immutable?: boolean;
  sortBy?: IUserSortBy;
  sortOrder?: IUserSortOrder;
  search?: string;
}
