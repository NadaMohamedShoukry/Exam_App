import AdminEditExam from "@/features/exams/components/admin-edit-exam";

interface EditExamPageProps {
  params: Promise<{ examId: string }>;
}
async function EditDiplomaPage({ params }: EditExamPageProps) {
  const { examId } = await params;
  return <AdminEditExam examId={examId} />;
}

export default EditDiplomaPage;
