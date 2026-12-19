import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface DashboardPageHeadingProps {
  title: string;
  description?: string;
  backHref?: string;
}
function UserDashboardPageHeading({
  title,
  description,
  backHref,
}: DashboardPageHeadingProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          {title}
        </h1>

        {description && <p className="text-sm text-gray-500">{description}</p>}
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
