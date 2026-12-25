"use client";
import DataTable, { Column } from "@/shared/components/data-table";
import useListParams from "@/shared/hooks/use-list-params";
import useDiplomas from "../lib/api/queries/useDiplomas";
import { useState } from "react";
import FilterPanel from "@/features/admin-dashboard/components/filters-panel";
import PageHeader from "@/features/admin-dashboard/components/page-header";
import AdminPagination from "@/features/admin-dashboard/components/admin-pagination";
import Link from "next/link";
import { Diploma } from "../lib/types/diplomas";
import TableSortHeader from "@/features/admin-dashboard/components/table-sort-header";
import TableRowActions from "@/features/admin-dashboard/components/table-row-actions";
import Image from "next/image";
import useDeleteDiploma from "../lib/api/mutations/useDeleteDiploma";

function AdminDiplomasTable() {
  const { get, page, setParams } = useListParams();
  const immutableParam = get("immutable");
  const params = {
    page,
    limit: 12,
    search: get("search") || undefined,
    immutable: immutableParam ? immutableParam === "true" : undefined,
    sortBy: get("sortBy") || undefined,
    sortOrder: get("sortOrder") || undefined,
  };
  const { data, isPending, isError, error } = useDiplomas(params);
  const deleteDiplomaMutation = useDeleteDiploma();
  // what the user is typing, before clicking Apply
  const [search, setSearch] = useState(get("search"));
  const [immutable, setImmutable] = useState(get("immutable"));
  const [deleteId, setDeleteId] = useState<string | null>(null);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Could not load diplomas.</p>;

  const diplomas = data.payload.data;
  const meta = data.payload.metadata;

  const diplomaColumns: Column<Diploma>[] = [
    {
      header: "Image",
      className: "w-[100px]",
      cell: (d) => (
        <Image
          src={d.image}
          height={80}
          width={70}
          alt={d.title}
          className="h-20 w-17.5 object-cover"
        />
      ),
    },
    {
      header: "Title",
      className: "w-[200px]",
      cell: (d) => (
        <p className="truncate" title={d.title}>
          {d.title}
        </p>
      ),
    },
    {
      header: "Description",
      cell: (d) => (
        <p className="line-clamp-4 text-gray-500">{d.description}</p>
      ),
    },
    {
      header: <TableSortHeader />,
      className: "w-[86px]",
      cell: (d) => (
        <TableRowActions
          viewHref={`/admin/diplomas/${d.id}`}
          editHref={`/admin/diplomas/${d.id}/edit-diploma`}
          onDelete={() => deleteDiplomaMutation.mutate(d.id)}
        />
      ),
    },
  ];
  return (
    <div className="min-h-full bg-gray-100 font-mono">
      <PageHeader>
        <AdminPagination meta={meta} />
        <Link
          href={`/admin/diplomas/new-diploma`}
          className="ml-auto bg-emerald-500 px-4 py-2 text-white"
        >
          + Add New Diploma
        </Link>
      </PageHeader>

      <div className="space-y-6 p-6">
        <FilterPanel
          onApply={() => setParams({ search, immutable, page: "1" })}
          onClear={() => {
            setSearch("");
            setImmutable("");
            setParams({ search: "", immutable: "", page: "1" });
          }}
        >
          <input
            className="h-11 w-full border px-2"
            placeholder="Search by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="h-11 w-80 border px-2"
            value={immutable}
            onChange={(e) => setImmutable(e.target.value)}
          >
            <option value="">Immutability</option>
            <option value="true">Immutable</option>
            <option value="false">Mutable</option>
          </select>
        </FilterPanel>
        <DataTable
          columns={diplomaColumns}
          data={diplomas ?? []}
          getRowKey={(diploma) => diploma.id}
          isLoading={isPending}
          error={error}
        />
      </div>
    </div>
  );
}

export default AdminDiplomasTable;
