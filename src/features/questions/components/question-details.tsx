"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Ban, ExternalLink, PenLine, Trash2 } from "lucide-react";
import PageHeader from "@/features/admin-dashboard/components/page-header";

import useExamById from "@/features/exams/lib/api/queries/useExamById";
import useQuestionById from "../lib/api/queries/useQuestionById";
import useDeleteQuestion from "../lib/api/mutations/useDeleteQuestion";
import DeleteDialog from "@/shared/components/delete-dialog";

type Props = { examId: string; questionId: string };

export default function QuestionDetails({ examId, questionId }: Props) {
  const router = useRouter();
  const questionQuery = useQuestionById(examId, questionId);
  const examQuery = useExamById(examId);
  const deleteQuestionMutation = useDeleteQuestion(examId);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  if (questionQuery.isPending) return <p className="p-6">Loading...</p>;
  if (questionQuery.isError)
    return <p className="p-6">Could not load the question.</p>;

  const question = questionQuery.data.payload.question;
  const examTitle = examQuery.data?.payload.exam.title ?? "...";

  function handleDelete() {
    deleteQuestionMutation.mutate(questionId, {
      onSuccess: () => router.replace(`/admin/exams/${examId}/edit-exam`),
    });
  }

  return (
    <div className="min-h-full bg-gray-100 font-mono">
      <PageHeader>
        <div className="min-w-0">
          <h1 className="truncate font-sans text-lg font-bold">
            {question.text}
          </h1>
          <p className="font-sans text-sm text-gray-400">
            Exam:{" "}
            <Link
              href={`/admin/exams/${examId}/edit-exam`}
              className="inline-flex items-center gap-1 underline"
            >
              {examTitle} <ExternalLink className="size-3" />
            </Link>
          </p>
        </div>

        <div className="ml-auto flex  gap-2.5">
          <span
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-gray-200`}
          >
            <Ban className="size-4" />
            {question.immutable ? "Immutable" : "Mutable"}
          </span>
          <Link
            href={`/admin/exams/${examId}/questions/${questionId}/edit-question`}
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-blue-600 text-white`}
          >
            <PenLine className="size-4" /> Edit
          </Link>
          <button
            type="button"
            onClick={() => setIsDeleteOpen(true)}
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-red-600 text-white`}
          >
            <Trash2 className="size-4" /> Delete
          </button>
        </div>
      </PageHeader>

      <div className="p-6">
        <div className="space-y-3.5 bg-white p-4 text-sm">
          <div>
            <p className="text-gray-400">Headline</p>
            <p>{question.text}</p>
          </div>
          <div>
            <p className="text-gray-400">Exam</p>
            <Link
              href={`/admin/exams/${examId}/edit-exam`}
              className="inline-flex items-center border-b gap-2"
            >
              {examTitle} <ExternalLink className="size-4" />
            </Link>
          </div>
          <div>
            <p className="text-gray-400">Answers</p>
            <p>{question.answers.length}</p>
          </div>
        </div>
      </div>

      <DeleteDialog
        open={isDeleteOpen}
        title="Are you sure you want to delete this question?"
        pending={deleteQuestionMutation.isPending}
        onConfirm={handleDelete}
        onClose={() => setIsDeleteOpen(false)}
        description="No restoring"
        success={deleteQuestionMutation.isSuccess}
      />
    </div>
  );
}
