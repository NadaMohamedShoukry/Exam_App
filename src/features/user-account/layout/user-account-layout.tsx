import { ReactNode } from "react";
import UserAccountSidebar from "../components/user-account-sidebar";

type UserAccountLayoutProps = {
  children: ReactNode;
};
function UserAccountLayout({ children }: UserAccountLayoutProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:h-dvh lg:grid-cols-[282px_minmax(0,1fr)]">
      <UserAccountSidebar />

      <main className="min-w-0  border bg-white p-6">{children}</main>
    </div>
  );
}

export default UserAccountLayout;
