// components/quiz-navigation.tsx
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type ExamNavigationProps = {
  isFirst: boolean;
  isLast: boolean;
  isPending: boolean;
  onPrevious: () => void;
  onNext: () => void;
};
function ExamNavigation({
  isFirst,
  isLast,
  isPending,
  onPrevious,
  onNext,
}: ExamNavigationProps) {
  return (
    <div className="grid grid-cols-2 gap-4 pt-4 ">
      <Button
        onClick={onPrevious}
        disabled={isFirst}
        className="h-11.5 font-mono text-sm rounded-none bg-gray-200 text-gray-400 hover:bg-gray-300  hover:text-gray-500"
      >
        <ChevronLeft /> Previous
      </Button>
      <Button
        onClick={onNext}
        disabled={isPending}
        className="h-11.5 font-mono text-sm rounded-none bg-blue-600 hover:bg-blue-500 text-white"
      >
        {isLast ? "Submit" : "Next"} <ChevronRight />
      </Button>
    </div>
  );
}

export default ExamNavigation;
