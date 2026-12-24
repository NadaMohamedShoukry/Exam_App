import { BookOpenCheck, GraduationCap, Logs, UserRound } from "lucide-react";

export const adminDashboardNavigation = [
  {
    title: "Diplomas",
    href: "/admin/diplomas",
    icon: GraduationCap,
  },
  {
    title: "Exams",
    href: "/admin/exams",
    icon: BookOpenCheck,
  },
  {
    title: "Account Settings",
    href: "/admin/account",
    icon: UserRound,
  },
  {
    title: "Audit Logs",
    href: "/admin/audit-logs",
    icon: Logs,
  },
];
