"use client";
import useExamById from "../lib/api/queries/useExamById";
import AdminExamForm from "./admin-exam-form";
type AdminEditExamProps = {
  examId: string;
};
function AdminEditExam({ examId }: AdminEditExamProps) {
  const examQuery = useExamById(examId);
  const exam = examQuery.data?.payload.exam;
  return <AdminExamForm exam={exam} />;
}

export default AdminEditExam;
