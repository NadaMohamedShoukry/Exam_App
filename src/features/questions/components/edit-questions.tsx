"use client";
import useQuestionById from "../lib/api/queries/useQuestionById";
import ExamQuestionsForm from "./exam-questions-form";
type EditQuestionsProps = {
  examId: string;
  questionId: string;
};
function EditQuestions({ examId, questionId }: EditQuestionsProps) {
  const questionQuery = useQuestionById(examId, questionId);

  if (questionQuery.isPending) return <p className="p-6">Loading...</p>;
  if (questionQuery.isError)
    return <p className="p-6">Could not load the question.</p>;

  const question = questionQuery.data?.payload.question;

  return (
    <ExamQuestionsForm
      examId={examId}
      questionId={questionId}
      question={question}
    />
  );
}

export default EditQuestions;
