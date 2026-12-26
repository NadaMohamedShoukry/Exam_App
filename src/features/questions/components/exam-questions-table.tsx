"use client";

import Link from "next/link";

import { Plus } from "lucide-react";
import DataTable, { Column } from "@/shared/components/data-table";
import useQuestionsByExamId from "@/features/questions/lib/api/queries/useQuestionsByExamId";
import { IQuestion } from "@/features/questions/lib/types/questions";
import TableRowActions from "@/features/admin-dashboard/components/table-row-actions";
import useDeleteQuestion from "../lib/api/mutations/useDeleteQuestion";
type ExamQuestionsTableProps = {
  examId: string;
};
export default function ExamQuestionsTable({
  examId,
}: ExamQuestionsTableProps) {
  const { data, isLoading, error } = useQuestionsByExamId(examId ?? "");
  const deleteQuestionMutation = useDeleteQuestion(examId);

  const columns: Column<IQuestion>[] = [
    { header: "Title", cell: (question) => question.text },
    {
      header: "",
      className: "w-[86px]",
      cell: (question) => (
        <TableRowActions
          viewHref={`/admin/exams/${examId}/questions/${question.id}`}
          editHref={`/admin/exams/${examId}/questions/${question.id}/edit-question`}
          showEdit={!question.immutable}
          showDelete={!question.immutable}
          onDelete={() => deleteQuestionMutation.mutate(question.id)}
        />
      ),
    },
  ];

  return (
    <section className="bg-white mx-6">
      <div className="flex h-10.25 items-center justify-between bg-blue-600 px-2.5 font-medium text-white">
        <h2>Exam Questions</h2>
        {/* a new exam has no ID yet, so questions can't be added */}
        {examId && (
          <Link
            href={`/admin/exams/${examId}/questions/new-questions`}
            className="flex items-center gap-1.5"
          >
            <Plus className="size-4" /> Add Questions
          </Link>
        )}
      </div>

      <DataTable
        grayHeader
        columns={columns}
        data={data?.payload.questions ?? []}
        getRowKey={(question) => question.id}
        isLoading={isLoading}
        error={error}
        emptyMessage={
          examId
            ? "No questions yet"
            : "Save the exam first, then add questions"
        }
      />
    </section>
  );
}
