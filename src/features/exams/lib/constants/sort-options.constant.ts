import { SortOption } from "@/features/admin-dashboard/components/table-sort-header";
import {
  ArrowDownAZ,
  ArrowUpAZ,
  CalendarArrowDown,
  CalendarArrowUp,
} from "lucide-react";

export const examSortOptions: SortOption[] = [
  { label: "Title (A-Z)", icon: ArrowUpAZ, sortBy: "title", sortOrder: "asc" },
  {
    label: "Title (Z-A)",
    icon: ArrowDownAZ,
    sortBy: "title",
    sortOrder: "desc",
  },
  {
    label: "Questions No.",
    icon: ArrowDownAZ,
    sortBy: "questions",
    sortOrder: "desc",
  },
  {
    label: "Questions No.",
    icon: ArrowUpAZ,
    sortBy: "questions",
    sortOrder: "asc",
  },
  {
    label: "Newest",
    icon: CalendarArrowDown,
    sortBy: "createdAt",
    sortOrder: "desc",
  },
  {
    label: "Oldest",
    icon: CalendarArrowUp,
    sortBy: "createdAt",
    sortOrder: "asc",
  },
];
