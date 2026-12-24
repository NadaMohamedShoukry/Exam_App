import DashboardSidebarContent from "../components/dashboard-sidebar-content";

function UserDashboardSidebar() {
  return (
    <aside className="hidden w-90.5 shrink-0 bg-blue-50 lg:sticky lg:top-0 lg:flex lg:flex-col lg:h-screen">
      <DashboardSidebarContent />
    </aside>
  );
}

export default UserDashboardSidebar;
