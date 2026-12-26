"use client";

import { Fragment } from "react";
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
import useQuestionById from "@/features/questions/lib/api/queries/useQuestionById";

function AdminBreadcrumbs() {
  const pathname = usePathname(); //  /admin/exams/abc/edit-exam
  const { diplomaId, examId, questionId } = useParams<{
    diplomaId?: string;
    examId?: string;
    questionId?: string;
  }>();

  const diploma = useDiplomaById(diplomaId ?? "");
  const exam = useExamById(examId ?? "");
  const question = useQuestionById(examId ?? "", questionId ?? "");

  const segments = pathname.split("/").filter(Boolean); // ["admin", "exams", ...]
  const section = segments[1];
  const lastPart = segments[segments.length - 1] ?? "";
  const links: { label: string; href: string }[] = [];

  if (section === "diplomas") {
    links.push({ label: "Diplomas", href: "/admin/diplomas" });

    if (diplomaId) {
      links.push({
        label: diploma.data?.payload.diploma.title ?? "...",
        href: `/admin/diplomas/${diplomaId}`,
      });
    }
    if (lastPart.startsWith("new"))
      links.push({ label: "Add New Diploma", href: pathname });
    if (lastPart.startsWith("edit"))
      links.push({ label: "Edit", href: pathname });
  }

  if (section === "exams") {
    links.push({ label: "Exams", href: "/admin/exams" });

    if (examId) {
      links.push({
        label: exam.data?.payload.exam.title ?? "...",
        href: `/admin/exams/${examId}/edit-exam`,
      });
    }

    if (segments.includes("questions")) {
      if (questionId) {
        links.push({
          label: "Questions",
          href: `/admin/exams/${examId}/edit-exam`,
        });
        links.push({
          label: question.data?.payload.question.text ?? "...",
          href: `/admin/exams/${examId}/questions/${questionId}`,
        });
      } else {
        links.push({ label: "Create New Question", href: pathname });
      }
    } else if (lastPart.startsWith("new")) {
      links.push({ label: "Create New Exam", href: pathname });
    }

    if (lastPart.startsWith("edit"))
      links.push({ label: "Edit", href: pathname });
  }

  if (section === "audit-logs") {
    links.push({ label: "Audit Logs", href: "/admin/audit-logs" });
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {links.map((link, index) => (
          <Fragment key={index}>
            {index > 0 && <BreadcrumbSeparator>/</BreadcrumbSeparator>}
            <BreadcrumbItem>
              {index === links.length - 1 ? (
                <BreadcrumbPage className="max-w-md truncate text-blue-600">
                  {link.label}
                </BreadcrumbPage>
              ) : (
                <BreadcrumbLink
                  className="max-w-48 truncate"
                  render={<Link href={link.href} />}
                >
                  {link.label}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default AdminBreadcrumbs;
