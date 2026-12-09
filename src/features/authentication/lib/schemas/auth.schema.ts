import { z } from "zod";

export const createAccountSchema = z.object({
  email: z.email("Please enter a valid email."),
});

export type CreateAccountFormValues = z.infer<typeof createAccountSchema>;
