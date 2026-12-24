import DashboardSidebarContent from "../components/dashboard-sidebar-content";

function AdminDashboardSidebar() {
  return (
    <aside className="hidden w-90.5 shrink-0 bg-gray-800 lg:sticky lg:top-0 lg:flex lg:flex-col lg:h-screen">
      <DashboardSidebarContent />
    </aside>
  );
}

export default AdminDashboardSidebar;
