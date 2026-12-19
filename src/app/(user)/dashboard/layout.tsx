import { requireRole } from "@/features/authorization/lib/authorizaion";
import UserDashboardHeader from "@/features/user-dashboard/layout/user-dashboard-header";
import UserDashboardSidebar from "@/features/user-dashboard/layout/user-dashboard-sidebar";
import { ReactNode } from "react";

interface UserDashboardLayoutTypes {
  children: ReactNode;
}

async function UserDashboardLayout({ children }: UserDashboardLayoutTypes) {
  await requireRole("USER");

  return (
    // <main className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
    //   <section>{children}</section>
    // </main>
    <div className="flex min-h-screen bg-gray-50">
      <UserDashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <UserDashboardHeader />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default UserDashboardLayout;
