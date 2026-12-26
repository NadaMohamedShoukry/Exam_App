// components/question-tabs.tsx
import { Plus, X } from "lucide-react";

type QuestionsTabsProps = {
  ids: string[];
  active: number;
  hasError: (index: number) => boolean;
  onSelect: (index: number) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
};

function QuestionsTabs({
  ids,
  active,
  hasError,
  onSelect,
  onRemove,
  onAdd,
}: QuestionsTabsProps) {
  return (
    <div className="flex overflow-x-auto bg-white">
      {ids.map((id, i) => (
        <div key={id} className="group relative max-w-31 min-w-16 flex-1">
          <button
            type="button"
            onClick={() => onSelect(i)}
            className={`h-10 w-full border-r ${
              i === active
                ? "border-x border-blue-600 bg-blue-50 text-blue-600"
                : "border-gray-200"
            } ${hasError(i) ? "text-red-600" : ""}`}
          >
            Q{i + 1}
          </button>
          {/* Only show the x button when there is more that one question */}
          {ids.length > 1 && (
            <button
              type="button"
              aria-label={`Remove question ${i + 1}`}
              onClick={() => onRemove(i)}
              className="absolute top-1 right-1.5 text-red-600 opacity-0 group-hover:opacity-100 focus:opacity-100"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      ))}
      {/* To add another question */}
      <button
        type="button"
        aria-label="Add question"
        onClick={onAdd}
        className="grid h-10 w-10 shrink-0 place-items-center bg-gray-200"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
export default QuestionsTabs;
