import { CircleUserRound, Lock, UserRound } from "lucide-react";

export const navigationItems = [
  {
    label: "Profile",
    href: "/dashboard/account",
    icon: CircleUserRound,
  },
  {
    label: "Change Password",
    href: "/dashboard/account/change-password",
    icon: Lock,
  },
];
