import { z } from "zod";

export const createAccountSchema = z.object({
  email: z.email("Please enter a valid email."),
});

export type CreateAccountFormValues = z.infer<typeof createAccountSchema>;

export const verifyEmailSchema = z.object({
  email: z.email(),
  code: z.string().length(6, "Please enter a valid otp."),
});

export type VerifyEmailFormValues = z.infer<typeof verifyEmailSchema>;

// Validates fields entered in the personal information form.
export const userInfoFormSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters."),
  firstName: z.string().min(1, "First name is required."),
  lastName: z.string().min(1, "Last name is required."),
  phone: z.string().min(1, "Phone number is required."),
});

// Validates personal information plus email.
export const userInfoSchema = userInfoFormSchema.extend({
  email: z.email("Invalid email address."),
});

// TODO: add regex one capital letter one small letter one special char
// Validates the password form.
export const passwordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
      .regex(
        /[^A-Za-z0-9\s]/,
        "Password must contain at least one special character.",
      ),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

// Validates the complete registration request.
export const registerSchema = userInfoFormSchema
  .extend({
    email: z.email("Invalid email address."),
    ...passwordSchema.shape, // get the passwords object field from passwordSchema
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type UserInfoFormValues = z.infer<typeof userInfoFormSchema>;
export type PasswordFormValues = z.infer<typeof passwordSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  username: z.string().min(1, "Please enter your name."),
  password: z.string().min(1, "Password is required."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
  email: z.email("Please enter a valid email."),
});
export const forgotPasswordRequestSchema = z.object({
  email: z.email("Please enter a valid email."),
  redirectUrl: z.url(),
});
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

// TODO: add regex one capital letter one small letter one special char
export const newPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
      .regex(
        /[^A-Za-z0-9\s]/,
        "Password must contain at least one special character.",
      ),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const resetNewPasswordRequestSchema = z
  .object({
    token: z.string(),
    ...newPasswordSchema.shape,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });
export type ResetNewPasswordFormValues = z.infer<typeof newPasswordSchema>;
