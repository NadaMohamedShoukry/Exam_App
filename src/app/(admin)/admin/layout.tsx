import AdminDashboardHeader from "@/features/admin-dashboard/layout/admin-dashboard-header";
import AdminDashboardSidebar from "@/features/admin-dashboard/layout/admin-dashboard-sidebar";
import { requireRole } from "@/features/authorization/lib/authorizaion";

import { ReactNode } from "react";

interface AdminDashboardLayoutTypes {
  children: ReactNode;
}

async function AdminDashboardLayout({ children }: AdminDashboardLayoutTypes) {
  await requireRole("ADMIN");

  return (
    // <main className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
    //   <section>{children}</section>
    // </main>
    <div className="flex min-h-screen bg-gray-50">
      <AdminDashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminDashboardHeader />

        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboardLayout;
