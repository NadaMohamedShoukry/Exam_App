import SubmissionResults from "@/features/submission/components/submission-results";

type SubmissionPageProps = {
  params: Promise<{ submissionId: string; diplomaId: string; examId: string }>;
};
async function SubmissionPage({ params }: SubmissionPageProps) {
  const { diplomaId, examId, submissionId } = await params;
  return (
    <SubmissionResults
      diplomaId={diplomaId}
      examId={examId}
      submissionId={submissionId}
    />
  );
}

export default SubmissionPage;
