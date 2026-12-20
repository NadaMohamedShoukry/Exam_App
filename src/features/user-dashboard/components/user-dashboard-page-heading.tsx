import { Button } from "@/components/ui/button";
import { ArrowLeft, LucideIcon } from "lucide-react";
import Link from "next/link";

interface DashboardPageHeadingProps {
  title: string;
  icon?: LucideIcon;
  backHref?: string;
}
function UserDashboardPageHeading({
  title,
  icon: Icon,
  backHref,
}: DashboardPageHeadingProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4 p-4 h-19.25 w-full bg-blue-600">
        {Icon && <Icon className="size-11.25 text-white" />}
        <h1 className="text-[32px] font-semibold tracking-tight text-white">
          {title}
        </h1>
      </div>

      {backHref && (
        <Button variant="outline" render={<Link href={backHref} />}>
          <ArrowLeft className="size-4" />
          Back
        </Button>
      )}
    </div>
  );
}

export default UserDashboardPageHeading;
