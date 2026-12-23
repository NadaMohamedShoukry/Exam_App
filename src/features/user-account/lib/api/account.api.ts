import "server-only";

import { createAxiosApiClient } from "@/shared/lib/api/axios.api";
import {
  IChangeEmailRequest,
  IGetAccountResponse,
  IChangeEmailResponse,
  IUpdateAccountRequest,
  IVerifyOtpRequest,
  IVerifyOtpResponse,
  IDeleteAccountResponse,
  IChangePasswordRequest,
  IChangePasswordResponse,
} from "../types/account";

export async function getAccount(accessToken: string) {
  const api = createAxiosApiClient(accessToken);

  const response = await api.get<IGetAccountResponse>("/api/users/profile");

  return response.data;
}

export async function updateAccount(
  accessToken: string,
  userData: IUpdateAccountRequest,
) {
  const api = createAxiosApiClient(accessToken);

  const response = await api.patch("api/users/profile", userData);
  console.log(response.data);
  return response.data;
}

export async function changeEmailRequest(
  accessToken: string,
  userData: IChangeEmailRequest,
) {
  const api = createAxiosApiClient(accessToken);
  console.log(userData);

  const response = await api.post<IChangeEmailResponse>(
    "/api/users/email/request",
    userData,
  );
  console.log(response.data);
  return response.data;
}

export async function verifyOtp(accessToken: string, code: IVerifyOtpRequest) {
  const api = createAxiosApiClient(accessToken);
  console.log(code);

  const response = await api.post<IVerifyOtpResponse>(
    "/api/users/email/confirm",
    code,
  );
  console.log(response.data);
  return response.data;
}

export async function changePassword(
  accessToken: string,
  passwords: IChangePasswordRequest,
) {
  const api = createAxiosApiClient(accessToken);

  const response = await api.post<IChangePasswordResponse>(
    "/api/users/change-password",
    passwords,
  );
  console.log(response.data);
  return response.data;
}

export async function deleteAccount(accessToken: string) {
  const api = createAxiosApiClient(accessToken);

  const response =
    await api.delete<IDeleteAccountResponse>("/api/users/account");
  console.log(response.data);
  return response.data;
}
