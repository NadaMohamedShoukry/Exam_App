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

export const personalInfoSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters."),
  email: z.email("Please enter a valid email address."),
  firstName: z.string().min(1, "First name is required."),
  lastName: z.string().min(1, "Last name is required."),
  phone: z.string().min(1, "Phone number is required."),
});

export const passwordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const registerSchema = personalInfoSchema
  .extend({
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;
export type PasswordFormValues = z.infer<typeof passwordSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  username: z.string().min(1, "Please enter your name."),
  password: z.string().min(1, "Password is required."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
