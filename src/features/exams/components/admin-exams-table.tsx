"use client";
import DataTable, { Column } from "@/shared/components/data-table";
import useListParams from "@/shared/hooks/use-list-params";

import { useState } from "react";
import FilterPanel from "@/features/admin-dashboard/components/filters-panel";
import PageHeader from "@/features/admin-dashboard/components/page-header";
import AdminPagination from "@/features/admin-dashboard/components/admin-pagination";
import Link from "next/link";

import TableSortHeader from "@/features/admin-dashboard/components/table-sort-header";
import TableRowActions from "@/features/admin-dashboard/components/table-row-actions";
import Image from "next/image";
import useDiplomaExams from "../lib/api/queries/useDiplomaExams";
import { IExam } from "../lib/types/exams";
import useDiplomas from "@/features/diplomas/lib/api/queries/useDiplomas";
import FilterSelect from "@/features/admin-dashboard/components/filter-select";
import { Search } from "lucide-react";
import { examSortOptions } from "../lib/constants/sort-options.constant";
import useDeleteExam from "../lib/api/mutations/useDeleteExam";

function AdminExamsTable() {
  const { get, page, setParams } = useListParams();
  const immutableParam = get("immutable");
  const params = {
    page,
    limit: 12,
    diplomaId: get("diplomaId") || undefined,
    search: get("search") || undefined,
    immutable: immutableParam ? immutableParam === "true" : undefined,
    sortBy: get("sortBy") || undefined,
    sortOrder: get("sortOrder") || undefined,
  };
  const { data, isPending, isError, error } = useDiplomaExams(params);

  // for the Diploma dropdown
  const diplomasQuery = useDiplomas();
  const diplomaOptions =
    diplomasQuery.data?.payload.data.map((d) => ({
      label: d.title,
      value: d.id,
    })) ?? [];

  const deleteDiplomaMutation = useDeleteExam();

  // what the user is typing, before clicking Apply
  const [search, setSearch] = useState(get("search"));
  const [immutable, setImmutable] = useState(get("immutable"));
  const [diplomaId, setDiplomaId] = useState(get("diplomaId"));

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Could not load exams.</p>;

  const exams = data.payload.data;
  const meta = data.payload.metadata;

  const examColumns: Column<IExam>[] = [
    {
      header: "Image",
      className: "w-[100px]",
      cell: (e) => (
        <Image
          src={e.image}
          width={70}
          height={80}
          alt={e.title}
          className="h-20 w-17.5 object-cover"
        />
      ),
    },
    { header: "Title", cell: (e) => e.title },
    {
      header: "Diploma",
      className: "w-[200px]",
      cell: (e) => (
        <p className="truncate" title={e.diploma.title}>
          {e.diploma.title}
        </p>
      ),
    },
    {
      header: "No. of Questions",
      className: "w-[194px]",
      cell: (e) => e.questionsCount,
    },
    {
      header: <TableSortHeader options={examSortOptions} />,
      className: "w-[86px]",
      cell: (e) => (
        <TableRowActions
          viewHref={`/admin/exams/${e.id}`}
          editHref={`/admin/exams/${e.id}/edit-exam`}
          showDelete={true}
          onDelete={() => deleteDiplomaMutation.mutate(e.id)}
        />
      ),
    },
  ];
  return (
    <div className="min-h-full bg-gray-100 font-mono">
      <PageHeader>
        <AdminPagination meta={meta} />
        <Link
          href={`/admin/exams/new-exam`}
          className="ml-auto bg-emerald-500 px-4 py-2 text-white"
        >
          + Create New Exam
        </Link>
      </PageHeader>

      <div className="space-y-6 p-6">
        <FilterPanel
          onApply={() => setParams({ search, diplomaId, immutable, page: "1" })}
          onClear={() => {
            setSearch("");
            setDiplomaId("");
            setImmutable("");
            setParams({ search: "", diplomaId: "", immutable: "", page: "1" });
          }}
        >
          <div className="relative">
            <input
              className="h-11.5 w-full border border-gray-200 px-2.5 text-sm outline-none focus:border-blue-600"
              placeholder="Search by title"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute top-3.75 right-2.5 size-4 text-gray-300" />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <FilterSelect
              placeholder="Diploma"
              value={diplomaId}
              onChange={setDiplomaId}
              options={diplomaOptions}
            />
            <FilterSelect
              placeholder="Immutability"
              value={immutable}
              onChange={setImmutable}
              options={[
                { label: "Immutable", value: "true" },
                { label: "Mutable", value: "false" },
              ]}
            />
          </div>
        </FilterPanel>
        <DataTable
          columns={examColumns}
          data={exams ?? []}
          getRowKey={(exam) => exam.id}
          isLoading={isPending}
          error={error}
        />
      </div>
    </div>
  );
}

export default AdminExamsTable;
