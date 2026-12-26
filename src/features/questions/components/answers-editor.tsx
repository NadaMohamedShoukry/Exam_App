// components/answers-editor.tsx
import { useState } from "react";
import { useFieldArray, UseFormReturn } from "react-hook-form";
import { Check, CheckCheck, Plus, Trash2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { QuestionPageValues } from "../lib/schemas/questions.schema";

type AnswersEditorProps = {
  form: UseFormReturn<QuestionPageValues>; // Receiving form frm parent component
  index: number; // which question we are editing
};
const MAX_ANSWERS = 4;
function AnswersEditor({ form, index }: AnswersEditorProps) {
  // List of answers to show -> fields
  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: `questions.${index}.answers`,
  });
  const [isAdding, setIsAdding] = useState(fields.length === 0);
  // The answer we are typing currently
  const [newAnswer, setNewAnswer] = useState("");

  // Validation errors
  const errors = form.formState.errors.questions?.[index]?.answers;
  const errorMessage = errors?.root?.message ?? errors?.message;

  const isFull = fields.length >= MAX_ANSWERS;

  function addAnswer() {
    if (!newAnswer.trim() || isFull) return;
    append(
      { text: newAnswer.trim(), isCorrect: false },
      { shouldFocus: false },
    );
    setNewAnswer("");

    // Answers completed
    if (fields.length + 1 === MAX_ANSWERS) setIsAdding(false);
  }

  // The chosed answer is correct the rest is wrong
  function markCorrect(chosen: number) {
    replace(
      fields.map((answer, i) => ({
        text: answer.text,
        isCorrect: i === chosen,
      })),
    );
  }

  return (
    <div>
      {/* Table header */}
      <div className="flex h-10 items-center bg-gray-200 text-sm font-semibold">
        <span className="flex-1 pl-14">Body</span>
        <button
          type="button"
          disabled={isFull}
          onClick={() => setIsAdding(true)}
          className="flex h-10 w-37.5 items-center justify-center gap-2.5 bg-emerald-500 font-normal text-white"
        >
          <Plus className="size-4" /> Add Answer
        </button>
      </div>

      {/* One row for each answer */}
      {fields.map((answer, i) => (
        <div
          key={answer.id}
          className="flex min-h-12.5 items-stretch border-b border-gray-100 text-sm"
        >
          <button
            type="button"
            aria-label="Delete answer"
            onClick={() => remove(i)}
            className="grid w-12.5 place-items-center bg-red-50 text-red-600"
          >
            <Trash2 className="size-4" />
          </button>
          <p className="flex-1 self-center px-4">{answer.text}</p>

          {answer.isCorrect ? (
            <span className="mr-3.75 flex items-center gap-1.5 text-xs text-emerald-500">
              <CheckCheck className="size-3.5" /> Correct Answer
            </span>
          ) : (
            <button
              type="button"
              onClick={() => markCorrect(i)}
              className="mr-2.75 flex h-7.5 items-center gap-1.5 self-center bg-gray-200 px-2.5 text-xs"
            >
              <Check className="size-3.5" /> Mark Correct
            </button>
          )}
        </div>
      ))}

      {/* Only show the add row when clicking add answer */}
      {isAdding && !isFull && (
        <div className="flex h-15 items-center gap-2.5 bg-emerald-50 pr-2.5">
          <div className="grid w-12.5 place-items-center">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setIsAdding(false)}
              className="grid size-7.5 place-items-center rounded-full border border-gray-300"
            >
              <X className="size-4" />
            </button>
          </div>
          <Input
            aria-label="Answer body"
            placeholder="Enter answer body"
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // don't submit the whole form
                addAnswer();
              }
            }}
            className="h-10 flex-1 rounded-none border-emerald-500 bg-white focus-visible:ring-0"
          />
          <button
            type="button"
            onClick={addAnswer}
            className="flex h-10 w-32.5 items-center justify-center gap-2 bg-emerald-500 text-sm text-white"
          >
            <Plus className="size-4" /> Add
          </button>
        </div>
      )}

      {errorMessage && (
        <p className="p-2 text-sm text-red-600">{errorMessage}</p>
      )}
    </div>
  );
}

export default AnswersEditor;
