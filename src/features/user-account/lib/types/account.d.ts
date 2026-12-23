import { IUser } from "@/features/authentication/lib/types/auth";

export interface IUserAccount {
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

export interface IGetAccountResponse {
  status: boolean;
  code: number;
  payload: {
    user: IUserAccount;
  };
}

export interface IUpdateAccountRequest {
  firstName: string;
  lastName: string;
  profilePhoto?: string | null;
  phone: string;
}

export interface IChangeEmailRequest {
  newEmail: string;
}

export interface IChangeEmailResponse {
  message: string;
  code: string;
}

export interface IVerifyOtpRequest {
  code: string;
}

export interface IVerifyOtpResponse {
  message: string;
  user: IUser;
}

export interface IChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
export interface IChangePasswordResponse {
  message: string;
}
export interface IDeleteAccountResponse {
  message: string;
}
