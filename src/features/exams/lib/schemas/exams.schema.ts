import { z } from "zod";

export const examSchema = z.object({
  title: z.string().min(1, "Exam title is required."),
  description: z.string().min(1, "Exam description is required."),
  image: z.string().min(1, "Exam image is required."),
  duration: z.number().positive("Duration must be greater than 0."),
  diplomaId: z.uuid("Invalid diploma ID."),
});

export type SaveExamFormValues = z.infer<typeof examSchema>;
