"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import useDiplomaById from "@/features/diplomas/lib/api/queries/useDiplomaById";
import useExamById from "@/features/exams/lib/api/queries/useExamById";
import { Fragment } from "react";

function DashboardBreadcrumbs() {
  // 1. Read the URL
  const pathname = usePathname(); // e.g. "/dashboard/account"
  const params = useParams<{ diplomaId?: string; examId?: string }>();
  const diplomaId = params.diplomaId;
  const examId = params.examId;

  // 2. Get the names (the hooks do nothing if there is no id)
  const diploma = useDiplomaById(diplomaId ?? "");
  const exam = useExamById(examId ?? "");

  const diplomaName = diploma.data?.payload?.diploma?.title ?? "Loading...";
  const examName = exam.data?.payload?.exam?.title ?? "Loading...";

  // 3. Build the list, starting with Dashboard
  const links = [{ label: "Dashboard", href: "/dashboard" }];

  if (pathname.startsWith("/dashboard/diplomas")) {
    links.push({ label: "Diplomas", href: "/dashboard/diplomas" });

    if (diplomaId) {
      const examsUrl = `/dashboard/diplomas/${diplomaId}/exams`;
      links.push({ label: diplomaName, href: examsUrl });

      if (examId) {
        links.push({ label: examName, href: `${examsUrl}/${examId}` });
      } else {
        links.push({ label: "Exams", href: examsUrl });
      }
    }
  }

  if (pathname.startsWith("/dashboard/account")) {
    links.push({ label: "Account", href: "/dashboard/account" });
  }

  // 4. Display the list
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {links.map((link, index) => {
          const isLast = index === links.length - 1;

          // the current page is plain text, with no separator after it
          if (isLast) {
            return (
              <BreadcrumbItem key={link.label}>
                <BreadcrumbPage>{link.label}</BreadcrumbPage>
              </BreadcrumbItem>
            );
          }

          return (
            <Fragment key={link.label}>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={link.href} />}>
                  {link.label}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default DashboardBreadcrumbs;
