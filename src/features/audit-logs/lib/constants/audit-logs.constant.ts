import {
  ArrowDownAZ,
  ArrowUpAZ,
  CalendarArrowDown,
  CalendarArrowUp,
} from "lucide-react";
import { SortOption } from "@/features/admin-dashboard/components/table-sort-header";

export const auditLogSortOptions: SortOption[] = [
  { label: "Action", icon: ArrowDownAZ, sortBy: "action", sortOrder: "desc" },
  { label: "Action", icon: ArrowUpAZ, sortBy: "action", sortOrder: "asc" },
  { label: "User", icon: ArrowDownAZ, sortBy: "user", sortOrder: "desc" },
  { label: "User", icon: ArrowUpAZ, sortBy: "user", sortOrder: "asc" },
  { label: "Entity", icon: ArrowDownAZ, sortBy: "entity", sortOrder: "desc" },
  { label: "Entity", icon: ArrowUpAZ, sortBy: "entity", sortOrder: "asc" },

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
