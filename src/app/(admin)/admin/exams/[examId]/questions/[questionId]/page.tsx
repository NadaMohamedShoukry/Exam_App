import QuestionDetails from "@/features/questions/components/question-details";
type QuestionDetailsPageProps = {
  params: Promise<{ examId: string; questionId: string }>;
};
async function QuestionDetailsPage({ params }: QuestionDetailsPageProps) {
  const { examId, questionId } = await params;
  return <QuestionDetails examId={examId} questionId={questionId} />;
}

export default QuestionDetailsPage;
