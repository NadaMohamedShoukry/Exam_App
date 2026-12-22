export interface UserAccount {
  id: string;
  username: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  profilePhoto: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: "ADMIN" | "USER";
  createdAt: string;
  updatedAt: string;
}

export interface GetAccountResponse {
  status: boolean;
  code: number;
  payload: {
    user: UserAccount;
  };
}

export interface UpdateAccountRequest {
  firstName: string;
  lastName: string;
  profilePhoto?: string | null;
  phone: string;
}
