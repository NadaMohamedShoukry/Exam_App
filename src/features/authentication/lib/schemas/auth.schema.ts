import { z } from "zod";

export const createAccountSchema = z.object({
  email: z.email("Please enter a valid email."),
});

export type CreateAccountFormValues = z.infer<typeof createAccountSchema>;

export const verifyOtpSchema = z.object({
  email: z.email(),
  code: z.string().length(6, "Please enter a valid otp."),
});

export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
