import { IAnswerAnalytics } from "../lib/types/submission";
import Answers from "./answers";

function Questions({ item }: { item: IAnswerAnalytics }) {
  const { questionText, selectedAnswer, correctAnswer, isCorrect } = item;

  return (
    <section className="space-y-2.5">
      <h3 className="text-xl font-semibold text-blue-600">{questionText}</h3>

      {!isCorrect && selectedAnswer && (
        <Answers
          answer={selectedAnswer.text}
          correct={false}
          selected={!isCorrect}
        />
      )}
      <Answers
        answer={correctAnswer.text}
        correct={true}
        selected={isCorrect}
      />

      {!selectedAnswer && <p className="text-sm text-red-600">Not answered</p>}
    </section>
  );
}

export default Questions;
