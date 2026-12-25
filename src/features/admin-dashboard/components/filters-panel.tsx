type Props = {
  children: React.ReactNode;
  onApply: () => void;
  onClear: () => void;
};

function FilterPanel({ children, onApply, onClear }: Props) {
  return (
    <section className="bg-white">
      <h2 className="bg-blue-600 p-2.5 text-white">Search & Filters</h2>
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
