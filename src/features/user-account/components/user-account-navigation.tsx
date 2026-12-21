"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems } from "../lib/constants/account-navigation.constant";

function UserAccountNavigation() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2">
      {navigationItems.map(({ label, href, icon: Icon }) => {
        const isActive = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2.5 px-4 py-2.5 text-[16px] font-mono font-normal transition-colors ${
              isActive
                ? "bg-blue-50 text-blue-600"
                : "text-gray-500 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <Icon className="size-6" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export default UserAccountNavigation;
