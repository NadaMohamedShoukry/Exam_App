"use client";

import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { LucideIcon } from "lucide-react";
import { ReactElement } from "react";

export interface DropdownMenuOption {
  label: string;
  icon?: LucideIcon;
  href?: string;
  onClick?: () => void;
  variant?: "default" | "destructive";
  className?: string;
  iconClassName?: string;
  separatorAfter?: boolean;
}

interface AppDropdownMenuProps {
  trigger: React.ReactNode;
  items: DropdownMenuOption[];
  align?: "start" | "center" | "end";
  contentClassName?: string;
}

function AppDropdownMenu({
  trigger,
  items,
  align = "end",
  contentClassName,
}: AppDropdownMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={trigger as ReactElement} />

      <DropdownMenuContent align={align} className={contentClassName}>
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={`${item.label}-${index}`}>
              <DropdownMenuItem
                variant={item.variant ?? "default"}
                onClick={item.onClick}
                render={item.href ? <Link href={item.href} /> : undefined}
                className={item.className}
              >
                {Icon && <Icon className={item.iconClassName} />}
                {item.label}
              </DropdownMenuItem>

              {item.separatorAfter && <DropdownMenuSeparator />}
            </div>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default AppDropdownMenu;
