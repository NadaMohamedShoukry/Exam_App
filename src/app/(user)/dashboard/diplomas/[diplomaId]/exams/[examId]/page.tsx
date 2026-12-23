import ExamLayout from "@/features/exams/layout/exam-layout";

interface ExamPageProps {
  params: Promise<{ examId: string }>;
}
async function ExamPage({ params }: ExamPageProps) {
  const { examId } = await params;
  return <ExamLayout examId={examId} />;
}

export default ExamPage;
