import AdminExamDetails from "@/features/exams/components/admin-exam-details";

interface AdminExamPageProps {
  params: Promise<{ examId: string }>;
}
async function AdminExamPage({ params }: AdminExamPageProps) {
  const { examId } = await params;
  return <AdminExamDetails examId={examId} />;
}

export default AdminExamPage;
