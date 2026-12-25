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
        <img src={d.image} alt="" className="h-20 w-17.5 object-cover" />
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
          editHref={`/admin/diplomas/${d.id}/edit`}
          onDelete={() => setDeleteId(d.id)}
        />
      ),
    },
  ];
  return (
    <div className="min-h-full bg-gray-100 font-mono">
      <PageHeader>
        <AdminPagination meta={meta} />
        <Link
          href={`/admin/diplomas/new`}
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
          data={data?.payload.data ?? []}
          getRowKey={(exam) => exam.id}
          isLoading={isPending}
          error={error}
        />
        {/* <AdminTable headers={["Image", "Title", "Description", <SortHeader key="sort" />]}>
          {diplomas.map((diploma) => (
            <tr key={diploma.id} className="border-b">
              <td className="p-2.5">
                <img src={diploma.image} alt="" className="h-20 w-[70px] object-cover" />
              </td>
              <td className="px-4">
                <p className="w-40 truncate" title={diploma.title}>{diploma.title}</p>
              </td>
              <td className="px-4 text-gray-500">
                <p className="line-clamp-4">{diploma.description}</p>
              </td>
              <td className="px-4">
                <RowActions viewHref={`/admin/diplomas/${diploma.id}`} />
              </td>
            </tr>
          ))}
        </AdminTable> */}
      </div>
    </div>
  );
}

export default AdminDiplomasTable;
