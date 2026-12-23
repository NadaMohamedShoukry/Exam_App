interface ExamPageProps {
  params: Promise<{ examId: string }>;
}
async function ExamPage({ params }: ExamPageProps) {
  const { examId } = await params;
  return <div>{examId}</div>;
}

export default ExamPage;
