"use client";

import DashboardBreadcrumbs from "@/shared/layout/dashboard-breadcrumbs";
import AdminMobileDashboard from "./admin-mobile-dashboard-sidebar";

function AdminDashboardHeader() {
  return (
    <header className="flex h-12.5 items-center justify-between bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <AdminMobileDashboard />
        <div className="min-w-0">
          <DashboardBreadcrumbs />
        </div>
      </div>
    </header>
  );
}
export default AdminDashboardHeader;
