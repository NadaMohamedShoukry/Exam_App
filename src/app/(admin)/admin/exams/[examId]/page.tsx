import ExamLayout from "@/features/exams/layout/exam-layout";

interface AdminExamPageProps {
  params: Promise<{ examId: string }>;
}
async function AdminExamPage({ params }: AdminExamPageProps) {
  const { examId } = await params;
  return <ExamLayout examId={examId} />;
}

export default AdminExamPage;
