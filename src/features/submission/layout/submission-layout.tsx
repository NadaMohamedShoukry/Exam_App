"use client";
import UserDashboardPageHeading from "@/features/user-dashboard/components/user-dashboard-page-heading";
import SubmissionResults from "../components/submission-results";
import useExamById from "@/features/exams/lib/api/queries/useExamById";
type SubmissionLayout = {
  examId: string;
  diplomaId: string;
  submissionId: string;
};
function SubmissionLayout({
  examId,
  diplomaId,
  submissionId,
}: SubmissionLayout) {
  const examQuery = useExamById(examId);

  if (examQuery.isPending) return <p>Loading...</p>;
  if (examQuery.isError) return <p>Could not load the exam.</p>;

  const exam = examQuery.data.payload.exam;

  return (
    <>
      <UserDashboardPageHeading
        title={`${exam?.title}`}
        showBackButton={true}
      />

      <SubmissionResults
        diplomaId={diplomaId}
        examId={examId}
        submissionId={submissionId}
      />
    </>
  );
}
export default SubmissionLayout;
