import { DropdownMenuOption } from "@/shared/components/add-dropdown-menu";
import { UserRound, LogOut, LayoutGrid } from "lucide-react";
import { signOut } from "next-auth/react";

export const adminMenuItems: DropdownMenuOption[] = [
  {
    label: "Account",
    icon: UserRound,
    href: "/admin/account",
    iconClassName: "size-4.5 text-gray-500",
    className: "h-12.5 px-4 gap-1.5 border-b border-grey-100",
  },
  {
    label: "Application",
    icon: LayoutGrid,
    href: "/admin",
    iconClassName: "size-4.5 text-gray-500",
    className: "h-12.5 px-4 gap-1.5 border-b border-grey-100",
  },
  {
    label: "Logout",
    icon: LogOut,
    onClick: () => signOut({ callbackUrl: "/" }),
    variant: "destructive",
    iconClassName: "size-4.5 text-red-100 rotate-180",
    className: "h-12.5 px-4 gap-1.5",
  },
];
