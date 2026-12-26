import { SlidersHorizontal } from "lucide-react";

type Props = {
  children: React.ReactNode;
  onApply: () => void;
  onClear: () => void;
};

function FilterPanel({ children, onApply, onClear }: Props) {
  return (
    <section className="bg-white">
      <div className="flex items-center gap-1 px-2.5 bg-blue-600">
        <SlidersHorizontal className="size-5 text-white" />
        <h2 className=" p-2.5 text-white">Search & Filters</h2>
      </div>
      <div className="space-y-2.5 p-4">
        {children}
        <div className="flex justify-end gap-2">
          <button className="h-9 w-24" onClick={onClear}>
            Clear
          </button>
          <button className="h-9 w-24 bg-gray-200" onClick={onApply}>
            Apply
          </button>
        </div>
      </div>
    </section>
  );
}
export default FilterPanel;
