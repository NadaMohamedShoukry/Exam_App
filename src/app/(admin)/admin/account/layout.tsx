import UserAccountLayout from "@/features/user-account/layout/user-account-layout";
import UserDashboardPageHeading from "@/features/user-dashboard/components/user-dashboard-page-heading";
import { UserRound } from "lucide-react";

type AccountLayoutProps = {
  children: React.ReactNode;
};

function AccountLayout({ children }: AccountLayoutProps) {
  return (
    <div className="space-y-6">
      <UserDashboardPageHeading
        title="Account Settings"
        icon={UserRound}
        showBackButton={true}
      />
      <UserAccountLayout>{children}</UserAccountLayout>
    </div>
  );
}

export default AccountLayout;
