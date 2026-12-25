"use client";

import { ArrowDownWideNarrow, LucideIcon } from "lucide-react";

import useListParams from "@/shared/hooks/use-list-params";
import AppDropdownMenu from "@/shared/components/add-dropdown-menu";
export type SortOption = {
  label: string;
  icon: LucideIcon;
  sortBy: string;
  sortOrder: "asc" | "desc";
};
function TableSortHeader({ options }: { options: SortOption[] }) {
  const { setParams } = useListParams();

  const items = options.map((option) => ({
    label: option.label,
    icon: option.icon,
    iconClassName: "size-4.5 text-gray-500",
    className: "h-12.5 px-3.5 gap-1.5 hover:bg-blue-50",
    onClick: () =>
      setParams({
        sortBy: option.sortBy,
        sortOrder: option.sortOrder,
        page: "1",
      }),
  }));
  return (
    <AppDropdownMenu
      contentClassName="w-49.75 rounded-none"
      trigger={
        <button type="button" className="ml-auto flex items-center gap-1">
          Sort <ArrowDownWideNarrow className="size-4" />
        </button>
      }
      items={items}
    />
  );
}
export default TableSortHeader;
