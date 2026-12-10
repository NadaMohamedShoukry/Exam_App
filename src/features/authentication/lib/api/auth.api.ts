import "server-only";
import {
  ICreateAccountRequest,
  ICreateAccountResponse,
  IVerifyOtpRequest,
  IVerifyOtpResponse,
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

export async function verifyOtp(credentials: IVerifyOtpRequest) {
  const api = createAxiosApiClient();
  console.log(credentials);
  const res = await api.post<IVerifyOtpResponse>(
    "/api/auth/confirm-email-verification",
    credentials,
  );
  console.log(res.data);
  return res.data;
}
