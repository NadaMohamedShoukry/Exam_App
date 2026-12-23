import { IQuestion } from "@/features/questions/lib/types/questions";

// components/question-options.tsx
type QuestionsOptionsProps = {
  question: IQuestion;
  selected?: string;
  onSelect: (id: string) => void;
};

function QuestionsOptions({
  question,
  selected,
  onSelect,
}: QuestionsOptionsProps) {
  return (
    <fieldset className="space-y-2.5">
      <legend className="mt-6 text-2xl font-semibold text-blue-600">
        {question.text}
      </legend>
      {question.answers.map((answer) => (
        <label
          key={answer.id}
          className="flex h-12.5 cursor-pointer items-center gap-2.5 text-gray-800 font-mono font-normal bg-gray-50 px-4 text-sm hover:bg-gray-100"
        >
          <input
            type="radio"
            name={question.id}
            checked={selected === answer.id}
            onChange={() => onSelect(answer.id)}
            className="size-4 accent-blue-600"
          />
          {answer.text}
        </label>
      ))}
    </fieldset>
  );
}
export default QuestionsOptions;
