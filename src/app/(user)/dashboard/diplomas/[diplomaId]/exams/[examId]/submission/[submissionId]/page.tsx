import SubmissionLayout from "@/features/submission/layout/submission-layout";

type SubmissionPageProps = {
  params: Promise<{ submissionId: string; diplomaId: string; examId: string }>;
};
async function SubmissionPage({ params }: SubmissionPageProps) {
  const { diplomaId, examId, submissionId } = await params;
  return (
    <SubmissionLayout
      examId={examId}
      diplomaId={diplomaId}
      submissionId={submissionId}
    />
  );
}

export default SubmissionPage;
