"use client";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

function UserLogoutButton() {
  return (
    <Button
      variant="ghost"
      onClick={() => signOut({ callbackUrl: "/" })}
      className="w-full justify-start gap-2.5 px-4 py-2.5 rounded-none font-mono fornt-normal text-[16px] text-red-500 hover:bg-red-50 hover:text-red-600"
    >
      <LogOut className="size-6 rotate-180" />
      Logout
    </Button>
  );
}

export default UserLogoutButton;
