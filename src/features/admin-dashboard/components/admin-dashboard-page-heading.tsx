import { LucideIcon } from "lucide-react";
import AdminDashboardBackButton from "./admin-dashboard-back-button";

interface DashboardPageHeadingProps {
  title: string;
  icon?: LucideIcon;
  showBackButton?: boolean;
}
function AdminDashboardPageHeading({
  title,
  icon: Icon,
  showBackButton,
}: DashboardPageHeadingProps) {
  return (
    <div className="flex gap-3 sm:flex-row sm:items-center sm:justify-between">
      {showBackButton && <AdminDashboardBackButton />}
      <div className="flex items-center gap-4 p-4 h-19.25 w-full bg-blue-600">
        {Icon && <Icon className=" size-10 lg:size-11.25 text-white" />}
        <h1 className="text-2xl lg:text-[32px] font-semibold tracking-tight text-white">
          {title}
        </h1>
      </div>
    </div>
  );
}

export default AdminDashboardPageHeading;
