import UserAccountNavigation from "./user-account-navigation";

import UserLogoutButton from "./user-logout-button";

function UserAccountSidebar() {
  return (
    <aside className="flex flex-col border bg-white p-6">
      <UserAccountNavigation />
      <div className="mt-auto">
        <UserLogoutButton />
      </div>
    </aside>
  );
}

export default UserAccountSidebar;
