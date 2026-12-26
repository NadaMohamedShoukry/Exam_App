"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CopyPlus, Save, X } from "lucide-react";
import PageHeader from "@/features/admin-dashboard/components/page-header";
import useSaveQuestion from "../lib/api/mutations/useSaveQuestion";
import useCreateBulkQuestions from "../lib/api/mutations/useCreateBulkQuestions";

import AnswersEditor from "./answers-editor";
import ExamSelect from "./exam-select";
import {
  questionPageSchema,
  QuestionPageValues,
} from "../lib/schemas/questions.schema";
import QuestionsTabs from "./questions-tabs";

// To support question in single and bulk mode along with examId
export type Question = QuestionPageValues["questions"][number];

const emptyQuestion: Question = { text: "", answers: [] };

type QuestionsFormProps = {
  examId: string;
  questionId?: string;
  question?: Question;
};

function QuestionsForm({ examId, questionId, question }: QuestionsFormProps) {
  const router = useRouter();
  const [isBulk, setIsBulk] = useState(false);
  const [active, setActive] = useState(0); // Which answer tab is opened

  const form = useForm<QuestionPageValues>({
    resolver: zodResolver(questionPageSchema),
    defaultValues: { examId, questions: [question ?? emptyQuestion] },
  });
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "questions",
  });
  const selectedExamId = useWatch({ control: form.control, name: "examId" });
  const { errors } = form.formState;

  const saveOneQuestionMutation = useSaveQuestion({
    examId: selectedExamId,
    questionId,
  });
  const saveManyQuestionsMutation = useCreateBulkQuestions({
    examId: selectedExamId,
  });
  const isSaving =
    saveOneQuestionMutation.isPending || saveManyQuestionsMutation.isPending;

  function onSubmit(values: QuestionPageValues) {
    const successOptions = {
      onSuccess: () => router.push(`/admin/exams/${values.examId}/edit-exam`),
    };

    if (isBulk)
      saveManyQuestionsMutation.mutate(
        { questions: values.questions },
        successOptions,
      );
    else saveOneQuestionMutation.mutate(values.questions[0], successOptions);
  }

  function addQuestion() {
    append(emptyQuestion);
    setActive(fields.length);
  }

  function removeQuestion(index: number) {
    if (index < active || active === fields.length - 1)
      setActive(Math.max(0, active - 1));
    remove(index);
  }

  // Current active field
  const current = fields[active];

  // Shown when adding one question at a time
  const questionHeadline = current && (
    <div key={current.id} className="space-y-1">
      <label htmlFor="headline" className="block">
        Question Headline
      </label>
      <input
        id="headline"
        {...form.register(`questions.${active}.text`)}
        className="h-11.5 w-full border border-gray-200 px-2.5 text-sm outline-none focus:border-blue-600"
      />
      <p className="text-sm text-red-600">
        {errors.questions?.[active]?.text?.message}
      </p>
    </div>
  );

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit, (formErrors) => {
        const index = formErrors.questions?.findIndex?.(Boolean) ?? -1;
        if (index >= 0) setActive(index);
      })}
      className="min-h-full bg-gray-100 font-mono"
    >
      <PageHeader>
        {/* hide in edit mode */}
        {!questionId && (
          <button
            type="button"
            aria-pressed={isBulk}
            onClick={() => setIsBulk(!isBulk)}
            // switching off with many questions would lose them
            disabled={isBulk && fields.length > 1}
            title={
              isBulk && fields.length > 1
                ? "Remove extra questions first"
                : undefined
            }
            className={`flex h-10 items-center gap-2.5 px-4 text-sm ${isBulk ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          >
            <CopyPlus className="size-4" /> Bulk Add Mode
          </button>
        )}
        <div className="ml-auto flex gap-2.5">
          <Link
            href={`/admin/exams/${examId}/edit-exam`}
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-gray-200`}
          >
            <X className="size-4" /> Cancel
          </Link>
          <button
            type="submit"
            disabled={isSaving}
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-emerald-500 text-white disabled:opacity-50`}
          >
            <Save className="size-4" /> {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </PageHeader>

      {/* Exam select bar */}
      <div className="space-y-6 p-6">
        <section className="bg-white">
          <h2 className="flex h-10.25 items-center bg-blue-600 px-2.5 font-semibold text-white">
            {isBulk ? "Exam Info" : "Question Information"}
          </h2>
          <div className="space-y-4 p-4">
            <div className="space-y-1">
              <p>Exam</p>
              <Controller
                name="examId"
                control={form.control}
                render={({ field }) => (
                  <ExamSelect
                    {...field}
                    aria-label="Exam"
                    disabled={!!questionId}
                  />
                )}
              />
              <p className="text-sm text-red-600">{errors.examId?.message}</p>
            </div>
            {!isBulk && questionHeadline}
          </div>
        </section>

        {/* Questions with answers section */}
        <section className="bg-white">
          <h2 className="flex h-10.25 items-center bg-blue-600 px-2.5 font-semibold text-white">
            {isBulk ? "Questions" : "Question Answers"}
          </h2>

          {isBulk && (
            <QuestionsTabs
              ids={fields.map((field) => field.id)}
              active={active}
              hasError={(index) => !!errors.questions?.[index]}
              onSelect={setActive}
              onRemove={removeQuestion}
              onAdd={addQuestion}
            />
          )}

          <div className={isBulk ? "space-y-4 border border-blue-600 p-4" : ""}>
            {/* Now the question headline will be included in the bulk section not outside it */}
            {isBulk && questionHeadline}
            {/* the key gives each question its own editor */}
            {current && (
              <AnswersEditor
                key={`answers-${current.id}`}
                form={form}
                index={active}
              />
            )}
          </div>
        </section>
      </div>
    </form>
  );
}
export default QuestionsForm;
