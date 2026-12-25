"use client";

import {
  ArrowDownAZ,
  ArrowDownWideNarrow,
  ArrowUpAZ,
  CalendarArrowDown,
  CalendarArrowUp,
} from "lucide-react";

import useListParams from "@/shared/hooks/use-list-params";
import AppDropdownMenu from "@/shared/components/add-dropdown-menu";

function SortHeader() {
  const { setParams } = useListParams();

  function sort(sortBy: string, sortOrder: string) {
    setParams({ sortBy, sortOrder, page: "1" });
  }

  return (
    <AppDropdownMenu
      contentClassName="w-49.75 rounded-none"
      trigger={
        <button type="button" className="ml-auto flex items-center gap-1">
          Sort <ArrowDownWideNarrow className="size-4" />
        </button>
      }
      items={[
        {
          label: "Title (A-Z) ",
          icon: ArrowUpAZ,
          iconClassName: "size-4.5 text-gray-500",
          className: "h-12.5 px-3.5 gap-1.5 hover:bg-blue-50",
          onClick: () => sort("title", "desc"),
        },
        {
          label: "Title (Z-A) ",
          icon: ArrowDownAZ,
          iconClassName: "size-4.5 text-gray-500",
          className: "h-12.5 px-3.5 gap-1.5 hover:bg-blue-50",
          onClick: () => sort("title", "asc"),
        },
        {
          label: "Newest ",
          icon: CalendarArrowDown,
          iconClassName: "size-4.5 text-gray-500",
          className: "h-12.5 px-3.5 gap-1.5 hover:bg-blue-50",
          onClick: () => sort("createdAt", "desc"),
        },
        {
          label: "Oldest ",
          icon: CalendarArrowUp,
          iconClassName: "size-4.5 text-gray-500",
          className: "h-12.5 px-3.5 gap-1.5 hover:bg-blue-50",
          onClick: () => sort("createdAt", "asc"),
        },
      ]}
    />
  );
}
export default SortHeader;
