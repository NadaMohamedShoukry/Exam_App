"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { Ellipsis, EllipsisVertical, LogOut, UserRound } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import AppDropdownMenu from "./add-dropdown-menu";
import { userMenuItems } from "@/features/user-dashboard/constants/user-menu-items.constant";

interface SidebarUserMenuProps {
  name: string;
  email: string;
  image?: string | null;
}

export function SidebarUserMenu({ name, email, image }: SidebarUserMenuProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/dashboard/account"
        className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-2 hover:bg-gray-50"
      >
        <Avatar className="size-9 shrink-0">
          <AvatarImage src={image ?? undefined} alt={name} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-900">{name}</p>
          <p className="truncate text-xs text-gray-500">{email}</p>
        </div>
      </Link>

      <AppDropdownMenu
        trigger={
          <button
            type="button"
            aria-label="Open account menu"
            className="flex size-4.5 shrink-0 items-center justify-center rounded-md text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-800"
          >
            <EllipsisVertical className="size-5" />
          </button>
        }
        items={userMenuItems}
        align="end"
        contentClassName=" w-65.75 h-37.5 rounded-none p-0"
      />
    </div>
  );
}
