import { Exam } from "../lib/types/exams";

interface ExamCardProps {
  exam: Exam;
}
function UserExamCard({ exam }: ExamCardProps) {
  return <div>{exam.title}</div>;
}

export default UserExamCard;
