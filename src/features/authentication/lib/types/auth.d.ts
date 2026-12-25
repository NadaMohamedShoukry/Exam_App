export interface ICreateAccountRequest {
  email: string;
}
export interface ICreateAccountResponse {
  message: string;
  code: string;
}

export interface IVerifyEmailRequest {
  email: string;
  code: string;
}
export interface IVerifyEmailResponse {
  message: string;
}

export interface IRegisterRequest {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phone: string;
}
export type IRole = "ADMIN" | "USER" | "SUPER_ADMIN";
export interface IUser {
  id: string;
  username: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  profilePhoto?: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: IRole;
  createdAt: string;
  updatedAt: string;
}
export interface IRegisterResponse {
  user: IUser;
  token: string;
}

export interface ILoginRequest {
  username: string;
  password: string;
}
export interface ILoginResponse {
  status: boolean;
  code: number;
  payload: { user: IUser; token: string };
}

export interface IForgotPasswordRequest {
  email: string;
  redirectUrl: string;
}
export interface IForgotPasswordResponse {
  message: string;
  resetToken: string;
}

export interface IResetNewPasswordRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}
export interface IResetNewPasswordResponse {
  message: string;
}
