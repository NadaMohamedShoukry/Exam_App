"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import DiplomaBreadcrumb from "./diploma-breadcrumb";

const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  diplomas: "Diplomas",
  exams: "Exams",
  profile: "Profile",
  questions: "Questions",
  answers: "Answers",
};

function DashboardBreadcrumbs() {
  // Get the url
  const pathname = usePathname();
  // Split it into segment
  const segments = pathname.split("/").filter(Boolean);

  // Check if it is a diploma url
  const isDiplomaExamsRoute =
    ["dashboard", "admin"].includes(segments[0]) &&
    segments[1] === "diplomas" &&
    segments.length === 4 &&
    segments[3] === "exams";

  // Get the diploma name
  if (isDiplomaExamsRoute) {
    const basePath = `/${segments[0]}`;

    return <DiplomaBreadcrumb diplomaId={segments[2]} basePath={basePath} />;
  }

  // Convert url segments into breadcrumbs items
  const items = segments.map((segment, index) => ({
    label: routeLabels[segment] ?? segment,
    href: `/${segments.slice(0, index + 1).join("/")}`,
  }));

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <div key={item.href} className="contents">
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={item.href} />}>
                    {item.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>

              {!isLast && <BreadcrumbSeparator />}
            </div>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default DashboardBreadcrumbs;
