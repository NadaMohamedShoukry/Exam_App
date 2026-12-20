"use client";

import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import useDiplomaById from "@/features/diplomas/lib/api/queries/useDiplomaById";

interface DiplomaBreadcrumbProps {
  diplomaId: string;
  basePath: string;
}

function DiplomaBreadcrumb({ diplomaId, basePath }: DiplomaBreadcrumbProps) {
  const { data, isPending } = useDiplomaById(diplomaId);

  const diplomaTitle = data?.payload?.diploma?.title;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href={basePath} />}>
            Dashboard
          </BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator />

        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href={`${basePath}/diplomas`} />}>
            Diplomas
          </BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator />

        <BreadcrumbItem>
          <span className="max-w-40 truncate">
            {isPending ? "Loading..." : (diplomaTitle ?? "Diploma")}
          </span>
        </BreadcrumbItem>

        <BreadcrumbSeparator />

        <BreadcrumbItem>
          <BreadcrumbPage>Exams</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default DiplomaBreadcrumb;
