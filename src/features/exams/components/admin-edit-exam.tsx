"use client";
import ExamQuestionsTable from "@/features/questions/components/exam-questions-table";
import useExamById from "../lib/api/queries/useExamById";
import AdminExamForm from "./admin-exam-form";
type AdminEditExamProps = {
  examId: string;
};
function AdminEditExam({ examId }: AdminEditExamProps) {
  const examQuery = useExamById(examId);
  const exam = examQuery.data?.payload.exam;
  return (
    <div>
      <AdminExamForm exam={exam} />
      <ExamQuestionsTable examId={examId} />
    </div>
  );
}

export default AdminEditExam;
