import { z } from "zod";
export const diplomaSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().min(1, "Description is required"),
  image: z.string().min(1, "Image is required"),
});

export type DiplomaFormValues = z.infer<typeof diplomaSchema>;
