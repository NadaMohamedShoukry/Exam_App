"use client";

import Link from "next/link";
import { FolderSearch, RotateCcw } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Questions from "./questions";
import ResultsChart from "./results-chart";
import ExamHeader from "@/features/exams/components/exam-header";
import useSubmissionById from "../lib/api/queries/useSubmissionById";

type SubmissionResultsProps = {
  diplomaId: string;
  examId: string;
  submissionId: string;
};

function SubmissionResults({
  diplomaId,
  examId,
  submissionId,
}: SubmissionResultsProps) {
  const submissionByIdQuery = useSubmissionById(examId, submissionId);

  if (submissionByIdQuery.isPending) return <p>Loading results...</p>;
  if (submissionByIdQuery.isError)
    return <p>{submissionByIdQuery.error.message}</p>;

  const { submission, analytics } = submissionByIdQuery.data.payload;
  const examsUrl = `/dashboard/diplomas/${diplomaId}/exams`;

  return (
    <div className="p-6 mt-6 space-y-4 font-mono bg-white">
      <ExamHeader
        title={submission.examTitle}
        current={submission.totalQuestions}
        total={submission.totalQuestions}
      />

      <h2 className="mt-6 mb-4 text-2xl font-semibold text-blue-600">
        Results:
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-[275px_1fr] gap-4">
        <ResultsChart
          correct={submission.correctAnswers}
          wrong={submission.wrongAnswers}
        />
        {/* Display question with correct answers */}
        <div className="h-128.5 space-y-5 overflow-y-auto border border-dashed border-blue-200 p-3.5">
          {analytics.map((item) => (
            <Questions key={item.questionId} item={item} />
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4">
        <Link
          href={`${examsUrl}/${examId}`}
          className={cn(
            buttonVariants(),
            "h-11.5 rounded-none bg-gray-200 text-gray-800 hover:bg-gray-300",
          )}
        >
          <RotateCcw className="size-4.5" /> Restart
        </Link>
        <Link
          href={examsUrl}
          className={cn(
            buttonVariants(),
            "h-11.5 rounded-none bg-blue-600 text-white hover:bg-blue-500",
          )}
        >
          <FolderSearch className="size-4.5" /> Explore
        </Link>
      </div>
    </div>
  );
}
export default SubmissionResults;
