import { z } from "zod";
// Validates fields entered in the personal account information form.
export const userAccountFormSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters."),
  firstName: z.string().min(1, "First name is required."),
  lastName: z.string().min(1, "Last name is required."),
  email: z.email("Invalid email address."),
  phone: z.string().min(1, "Phone number is required."),
  //   profilePhoto: z.string().nullable(),
});

export type UserAccountFormValues = z.infer<typeof userAccountFormSchema>;

export const userAccountRequestFormSchema = z.object({
  firstName: z.string().min(1, "First name is required."),
  lastName: z.string().min(1, "Last name is required."),
  //   profilePhoto: z.string().nullable(),
  phone: z.string().min(1, "Phone number is required."),
});

export type UserAccountRequestFormValues = z.infer<
  typeof userAccountRequestFormSchema
>;

export const changeEmailRequestSchema = z.object({
  newEmail: z.email("Please enter a valid email."),
});

export type ChangeEmailRequestFormValues = z.infer<
  typeof changeEmailRequestSchema
>;

export const verifyOtpSchema = z.object({
  code: z.string().length(6, "Please enter a valid otp."),
});

export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
