import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { Menu } from "lucide-react";
import DashboardSidebarContent from "../components/dashboard-sidebar-content";

function AdminMobileDashboardSidebar() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open navigation menu"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>

      <SheetContent side="left" className="w-72 p-0 bg-gray-800">
        <DashboardSidebarContent />
      </SheetContent>
    </Sheet>
  );
}

export default AdminMobileDashboardSidebar;
