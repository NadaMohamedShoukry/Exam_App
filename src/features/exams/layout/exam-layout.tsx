// components/exam-quiz.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ExamHeader from "../components/exam-header";
import QuestionsOptions from "../components/questions-options";
import ExamNavigation from "../components/exam-navigation";
import useCountDown from "../hooks/useCountDown";
import useExamById from "../lib/api/queries/useExamById";
import useQuestionsByExamId from "@/features/questions/lib/api/queries/useQuestionsByExamId";
import { IQuestion } from "@/features/questions/lib/types/questions";
import { IExamDetails } from "../lib/types/exams";
import UserDashboardPageHeading from "@/features/user-dashboard/components/user-dashboard-page-heading";
import useSubmitExam from "@/features/submission/lib/api/mutations/useSubmitExam";
import { useRouter } from "next/navigation";

function Exam({
  exam,
  questions,
}: {
  exam: IExamDetails;
  questions: IQuestion[];
}) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const hasSubmitted = useRef(false);

  const { seconds, startedAt } = useCountDown(
    `exam-${exam.id}`,
    exam.duration ?? 0,
  );

  const submitExamMutation = useSubmitExam();
  const question = questions[index];
  const isLast = index === questions.length - 1;

  const submit = useCallback(() => {
    if (hasSubmitted.current) return;
    hasSubmitted.current = true;

    submitExamMutation.mutate(
      {
        examId: exam.id,
        answers: Object.entries(answers).map(([questionId, answerId]) => ({
          questionId,
          answerId,
        })),
        startedAt,
      },
      {
        onSuccess: (result) => {
          sessionStorage.removeItem(`exam-${exam.id}`);
          // replace, so Back doesn't return to the finished exam
          router.replace(
            `/dashboard/diplomas/${exam.diplomaId}/exams/${exam.id}/submission/${result?.submission.id}`,
          );
        },
        onError: () => {
          hasSubmitted.current = false;
        },
      },
    );
  }, [submitExamMutation, exam.id, answers, startedAt, router]);

  useEffect(() => {
    if (seconds === 0) submit();
  }, [seconds, submit]);

  return (
    <div className="space-y-4 p-6 mt-6 font-mono bg-white">
      <ExamHeader
        title={`${exam.diploma.title} - ${exam.title}`}
        current={index + 1}
        total={questions.length}
        seconds={seconds}
        duration={exam.duration * 60}
      />
      <QuestionsOptions
        question={question}
        selected={answers[question.id]}
        onSelect={(id) => setAnswers((a) => ({ ...a, [question.id]: id }))}
      />
      <ExamNavigation
        isFirst={index === 0}
        isLast={isLast}
        isPending={submitExamMutation.isPending || submitExamMutation.isSuccess}
        onPrevious={() => setIndex((i) => i - 1)}
        onNext={() => (isLast ? submit() : setIndex((i) => i + 1))}
      />
    </div>
  );
}
function ExamLayout({ examId }: { examId: string }) {
  const examQuery = useExamById(examId);
  const questionsQuery = useQuestionsByExamId(examId);

  if (examQuery.isPending || questionsQuery.isPending) return <p>Loading...</p>;
  if (examQuery.isError || questionsQuery.isError)
    return <p>Could not load the exam.</p>;

  const exam = examQuery.data.payload.exam;
  const questions = questionsQuery.data.payload.questions;

  if (!questions.length) return <p>This exam has no questions.</p>;

  return (
    <>
      <UserDashboardPageHeading
        title={`${exam?.title}`}
        showBackButton={true}
      />
      {/* {result && <ExamResult result={result} />} */}
      <Exam exam={exam} questions={questions} />;
    </>
  );
}
export default ExamLayout;
