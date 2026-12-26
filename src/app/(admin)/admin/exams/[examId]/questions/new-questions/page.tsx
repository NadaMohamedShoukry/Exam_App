import ExamQuestionsForm from "@/features/questions/components/exam-questions-form";

type CreateQuestionsByExamIdPageProps = {
  params: Promise<{ examId: string }>;
};
async function CreateQuestionsByExamIdPage({
  params,
}: CreateQuestionsByExamIdPageProps) {
  const { examId } = await params;
  return <ExamQuestionsForm examId={examId} />;
}

export default CreateQuestionsByExamIdPage;
