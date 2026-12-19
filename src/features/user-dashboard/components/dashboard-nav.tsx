"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { userDashboardNavigation } from "../constants/user-dashboard-navigation.constat";
import { cn } from "cn";

interface DashboardNavProps {
  onNavigate?: () => void;
}

export function DashboardNav({ onNavigate }: DashboardNavProps) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {userDashboardNavigation.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2.5 p-4 text-[16px] text-gray-500 font-normal",
              isActive
                ? "bg-blue-100 text-blue-600 border border-blue-600"
                : "",
            )}
          >
            <Icon className="size-5 shrink-0" />
            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
