export interface ICreateAccountRequest {
  email: string;
}
export interface ICreateAccountResponse {
  message: string;
  code: string;
}

export interface IVerifyOtpRequest {
  email: string;
  code: string;
}
export interface IVerifyOtpResponse {
  message: string;
}
