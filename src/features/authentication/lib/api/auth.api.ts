import "server-only";
import {
  ICreateAccountRequest,
  ICreateAccountResponse,
  IForgotPasswordRequest,
  IForgotPasswordResponse,
  ILoginRequest,
  ILoginResponse,
  IRegisterRequest,
  IRegisterResponse,
  IResetNewPasswordRequest,
  IResetNewPasswordResponse,
  IVerifyEmailRequest,
  IVerifyEmailResponse,
} from "../types/auth";
import { createAxiosApiClient } from "@/shared/lib/api/axios.api";

export async function createAccount(credentials: ICreateAccountRequest) {
  const api = createAxiosApiClient();
  console.log(credentials);

  const res = await api.post<ICreateAccountResponse>(
    "/api/auth/send-email-verification",
    credentials,
  );
  console.log(res.data);
  return res.data;
}

export async function verifyEmail(credentials: IVerifyEmailRequest) {
  const api = createAxiosApiClient();
  console.log(credentials);
  const res = await api.post<IVerifyEmailResponse>(
    "/api/auth/confirm-email-verification",
    credentials,
  );
  console.log(res.data);
  return res.data;
}
export async function register(credentials: IRegisterRequest) {
  const api = createAxiosApiClient();
  console.log("Register credentials", credentials);
  const res = await api.post<IRegisterResponse>(
    "/api/auth/register",
    credentials,
  );
  console.log("Register res data", res.data);
  return res.data;
}

export async function login(credentials: ILoginRequest) {
  const api = createAxiosApiClient();

  const response = await api.post<ILoginResponse>(
    "/api/auth/login",
    credentials,
  );
  console.log("Raw Axios response:", response.data);
  return response.data;
}

export async function forgotPassword(credentials: IForgotPasswordRequest) {
  const api = createAxiosApiClient();
  console.log(credentials);
  const response = await api.post<IForgotPasswordResponse>(
    "/api/auth/forgot-password",
    credentials,
  );
  console.log("Raw Axios response:", response.data);
  return response.data;
}

export async function resetNewPassword(credentials: IResetNewPasswordRequest) {
  const api = createAxiosApiClient();
  console.log(credentials);
  const response = await api.post<IResetNewPasswordResponse>(
    "/api/auth/reset-password",
    credentials,
  );
  console.log("Raw Axios response:", response.data);
  return response.data;
}
