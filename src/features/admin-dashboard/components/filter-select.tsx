import { ChevronsUpDown } from "lucide-react";

type FilterSelectProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: { label: string; value: string }[];
};

function FilterSelect({
  value,
  onChange,
  placeholder,
  options,
}: FilterSelectProps) {
  return (
    <div className="relative w-[326px]">
      <select
        aria-label={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-[46px] w-full appearance-none border border-gray-200 bg-white px-2.5 text-sm text-gray-500 outline-none focus:border-blue-600"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronsUpDown className="pointer-events-none absolute top-[15px] right-2.5 size-4 text-gray-500" />
    </div>
  );
}

export default FilterSelect;
