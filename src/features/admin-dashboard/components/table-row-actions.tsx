"use client";

import AppDropdownMenu from "@/shared/components/add-dropdown-menu";
import { Ellipsis, Eye, Pencil, Trash2 } from "lucide-react";

type Props = {
  viewHref: string;
  editHref?: string;
  onDelete?: () => void;
  showEdit?: boolean;
  showDelete?: boolean;
};

function TableRowActions({
  viewHref,
  editHref,
  showEdit,
  showDelete,
  onDelete,
}: Props) {
  return (
    <AppDropdownMenu
      contentClassName="w-34 rounded-none"
      trigger={
        <button
          type="button"
          aria-label="Actions"
          className="ml-auto grid size-7.5 place-items-center bg-gray-200"
        >
          <Ellipsis className="size-4" />
        </button>
      }
      items={[
        {
          label: "View",
          icon: Eye,
          iconClassName: "size-4 text-green-500",
          className: "h-12.5 px-3.5 gap-1.5 hover:bg-blue-50",
          href: viewHref,
        },
        ...(editHref || showEdit
          ? [
              {
                label: "Edit",
                icon: Pencil,
                iconClassName: "size-4 text-blue-500",
                className: "h-12.5 px-3.5 gap-1.5 hover:bg-blue-50",
                href: editHref,
              },
            ]
          : []),
        ...(showDelete
          ? [
              {
                label: "Delete",
                icon: Trash2,
                iconClassName: "size-4 text-red-500",
                className: "h-12.5 px-3.5 gap-1.5 hover:bg-blue-50",
                variant: "destructive" as const,
                onClick: onDelete,
              },
            ]
          : []),
      ]}
    />
  );
}
export default TableRowActions;
