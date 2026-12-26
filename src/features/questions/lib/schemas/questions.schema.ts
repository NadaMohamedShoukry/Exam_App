import { z } from "zod";

const answerSchema = z.object({
  text: z.string().trim().min(1, "Answer is required"),
  isCorrect: z.boolean(),
});

export const questionSchema = z.object({
  text: z.string().trim().min(1, "Question is required"),
  answers: z
    .array(answerSchema)
    .min(2, "Add at least 2 answers")
    .max(4, "Maximum 4 answers")
    .refine(
      (answers) => answers.filter((a) => a.isCorrect).length === 1,
      "Choose the correct answer",
    ),
});

export const questionsSchema = z.object({
  questions: z.array(questionSchema).min(1),
});

export type QuestionFormValues = z.infer<typeof questionSchema>;
export type QuestionsFormValues = z.infer<typeof questionsSchema>;

// The whole questions page
export const questionPageSchema = questionsSchema.extend({
  examId: z.string().min(1, "Select an exam"),
});

export type QuestionPageValues = z.infer<typeof questionPageSchema>;
