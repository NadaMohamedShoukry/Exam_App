interface EditExamPageProps {
  params: Promise<{ examId: string }>;
}
async function EditDiplomaPage({ params }: EditExamPageProps) {
  const { examId } = await params;
  return <>{examId}</>;
}

export default EditDiplomaPage;
