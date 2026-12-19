"use client";

import DashboardBreadcrumbs from "@/shared/layout/dashboard-breadcrumbs";
import UserMobileDashboard from "./user-mobile-dashboard-sidebar";

function UserDashboardHeader() {
  return (
    <header className="flex h-12.5 items-center justify-between bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <UserMobileDashboard />
        <div className="min-w-0">
          {/* <DashboardBreadcrumbs /> */}
          diplomas
        </div>
      </div>
    </header>
  );
}
export default UserDashboardHeader;
