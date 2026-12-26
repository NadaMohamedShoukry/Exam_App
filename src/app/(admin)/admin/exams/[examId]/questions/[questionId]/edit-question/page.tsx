import EditQuestions from "@/features/questions/components/edit-questions";

type EditQuestionsByExamIdPageProps = {
  params: Promise<{ examId: string; questionId: string }>;
};
async function EditQuestionsByExamIdPage({
  params,
}: EditQuestionsByExamIdPageProps) {
  const { examId, questionId } = await params;
  return <EditQuestions examId={examId} questionId={questionId} />;
}

export default EditQuestionsByExamIdPage;
