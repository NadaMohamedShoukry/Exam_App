"use client";
import Image from "next/image";
import { SidebarUserMenu } from "../../../shared/components/sidebar-user-menu";
import { DashboardNav } from "./dashboard-nav";
import { useSession } from "next-auth/react";
import Link from "next/link";
function DashboardSidebarContent() {
  const { data: session } = useSession();
  const user = session?.user;

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  return (
    <>
      <Link href="/dashboard" className="flex h-19.25 items-center px-10 mt-10">
        <Image
          src="/admin_elevate_logo.png"
          alt="Elevate"
          width={120}
          height={35}
          className="h-auto w-48  object-contain"
          priority
        />
      </Link>

      <div className=" px-10 py-10">
        <DashboardNav />
      </div>

      {/* User profile and menu */}
      <div className="shrink-0 p-3 mt-auto">
        <SidebarUserMenu
          name={fullName || user?.username || "Admin"}
          email={user?.email || ""}
          image={user?.profilePhoto}
        />
      </div>
    </>
  );
}

export default DashboardSidebarContent;
