import { DropdownMenuOption } from "@/shared/components/add-dropdown-menu";
import { UserRound, LogOut, Bolt } from "lucide-react";
import { signOut } from "next-auth/react";

export const userMenuItems: DropdownMenuOption[] = [
  {
    label: "Account",
    icon: UserRound,
    href: "/dashboard/account",
    iconClassName: "size-4.5 text-gray-500",
    className: "h-12.5 px-4 gap-1.5 border-b border-grey-100",
  },
  {
    label: "Dashboard",
    icon: Bolt,
    href: "/dashboard",
    iconClassName: "size-4.5 text-gray-500",
    className: "h-12.5 px-4 gap-1.5 border-b border-grey-100",
  },
  {
    label: "Logout",
    icon: LogOut,
    onClick: () => signOut({ callbackUrl: "/" }), //TODO: use logout
    variant: "destructive",
    iconClassName: "size-4.5 text-red-100 rotate-180",
    className: "h-12.5 px-4 gap-1.5",
  },
];
