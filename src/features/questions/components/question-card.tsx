import { ExternalLink, Link } from "lucide-react";
import { IQuestionResponse } from "../lib/types/questions";
// TODO: Check why it did not work with details
type QuestionCard = {
  question: IQuestionResponse;
  examTitle: string;
  examId: string;
};
function QuestionCard({ question, examTitle, examId }: QuestionCard) {
  return (
    <div className="p-6">
      <div className="space-y-3.5 bg-white p-4 text-sm">
        <div>
          <p className="text-gray-400">Headline</p>
          <p>{question.text}</p>
        </div>
        <div>
          <p className="text-gray-400">Exam</p>
          <Link
            href={`/admin/exams/${examId}/edit-exam`}
            className="inline-flex items-center border-b gap-2"
          >
            {examTitle} <ExternalLink className="size-4" />
          </Link>
        </div>
        <div>
          <p className="text-gray-400">Answers</p>
          <p>{question.answers.length}</p>
        </div>
      </div>
    </div>
  );
}

export default QuestionCard;
