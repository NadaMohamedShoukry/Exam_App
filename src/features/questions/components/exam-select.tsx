import { ChevronDown } from "lucide-react";
import useDiplomaExams from "@/features/exams/lib/api/queries/useDiplomaExams";

type Props = React.SelectHTMLAttributes<HTMLSelectElement>;

function ExamSelect(props: Props) {
  const { data } = useDiplomaExams({ page: 1, limit: 100 });

  return (
    <div className="relative">
      <select
        {...props}
        className="h-[46px] w-full appearance-none border border-gray-200 bg-white px-2.5 text-sm outline-none focus:border-blue-600 disabled:bg-gray-50"
      >
        <option value="">Select exam</option>
        {data?.payload.data.map((exam) => (
          <option key={exam.id} value={exam.id}>
            {exam.title}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-[15px] right-3 size-4 text-gray-400" />
    </div>
  );
}
export default ExamSelect;
