"use client";

import { useState } from "react";
import Link from "next/link";
import { Ellipsis, ExternalLink, Search, Shredder } from "lucide-react";
import DataTable, { Column } from "@/shared/components/data-table";
import AppDropdownMenu from "@/shared/components/add-dropdown-menu";
import useListParams from "@/shared/hooks/use-list-params";
import FilterPanel from "@/features/admin-dashboard/components/filters-panel";
import FilterSelect from "@/features/admin-dashboard/components/filter-select";
import PageHeader from "@/features/admin-dashboard/components/page-header";
import AdminPagination from "@/features/admin-dashboard/components/admin-pagination";
import TableSortHeader from "@/features/admin-dashboard/components/table-sort-header";

import { IAuditLog, IGetAuditLogsParams } from "../lib/types/audit-logs";
import useAuditLogs from "../lib/api/queries/useAditLogs";
import { auditLogSortOptions } from "../lib/constants/audit-logs.constant";
import { Button } from "@/components/ui/button";
import { Can, usePermission } from "@/features/authorization/rbac/rbac-react";
import TableRowActions from "@/features/admin-dashboard/components/table-row-actions";
import useDeleteAuditLogById from "../lib/api/mutations/useDeleteAuditLogById";
import DeleteDialog from "@/shared/components/delete-dialog";
import useDeleteAuditLogs from "../lib/api/mutations/useDeleteAuditLogs";

const actionColors = {
  CREATE: "text-emerald-600",
  UPDATE: "text-yellow-600",
  DELETE: "text-red-600",
  SET_IMMUTABLE: "text-purple-600",
  SEED_DATA: "text-gray-600",
};

const roles: Record<string, { label: string; color: string }> = {
  SUPER_ADMIN: { label: "Super Admin", color: "text-red-600" },
  ADMIN: { label: "Admin", color: "text-blue-600" },
  USER: { label: "User", color: "text-gray-500" },
};

const categoryOptions = ["DIPLOMA", "EXAM", "QUESTION", "USER", "SYSTEM"].map(
  (category) => ({ label: category, value: category }),
);
const userOptions = ["SUPER_ADMIN", "ADMIN", "USER"].map((category) => ({
  label: category,
  value: category,
}));
const actionOptions = Object.keys(actionColors).map((option) => ({
  label: option,
  value: option,
}));

// the page of the changed item, if there is one
function getEntityLink(log: IAuditLog) {
  if (log.action === "DELETE") return null;
  if (log.category === "DIPLOMA") return `/admin/diplomas/${log.entityId}`;
  if (log.category === "EXAM") return `/admin/exams/${log.entityId}`;
  return null;
}

function AdminAuditLogsTable() {
  const { get, page, setParams } = useListParams();
  const params = {
    page,
    limit: 12,
    search: get("search") || undefined,
    category: (get("category") || undefined) as IGetAuditLogsParams["category"],
    action: (get("action") || undefined) as IGetAuditLogsParams["action"],
    actorUserId: get("actorUserId") || undefined,
    sortBy: (get("sortBy") || undefined) as IGetAuditLogsParams["sortBy"],
    sortOrder: (get("sortOrder") ||
      undefined) as IGetAuditLogsParams["sortOrder"],
  };

  const { data, isPending, isError, error } = useAuditLogs(params);
  const deleteOneAuditLogMutation = useDeleteAuditLogById();
  const canDelete = usePermission("auditLogs:delete-one");

  const deleteAuditLogsMutation = useDeleteAuditLogs();
  // what the user is choosing, before clicking Apply
  const [search, setSearch] = useState(get("search"));
  const [category, setCategory] = useState(get("category"));
  const [action, setAction] = useState(get("action"));
  const [user, setUser] = useState(get("user"));
  const [isOpen, setIsOpen] = useState(false);

  if (isPending) return <p className="p-6">Loading...</p>;
  if (isError) return <p className="p-6">{error.message}</p>;

  const columns: Column<IAuditLog>[] = [
    {
      header: "Action",
      className: "w-30",
      cell: (log) => (
        <div className="leading-4.25">
          <p className={`text-sm font-bold ${actionColors[log.action]}`}>
            {log.action}
          </p>
          <p className="text-xs text-gray-400">Method: {log.httpMethod}</p>
        </div>
      ),
    },
    {
      header: "User",
      className: "w-62.5",
      cell: (log) => {
        const role = roles[log.actorRole] ?? roles.USER;

        return (
          <div className="text-xs leading-4">
            <p className="truncate text-sm leading-4.5 text-gray-800">
              {log.actorUsername}
            </p>
            <p className="truncate text-gray-400">{log.actorEmail}</p>
            <p className={`${role.color} font-medium`}>{role.label}</p>
          </div>
        );
      },
    },
    {
      header: "Entity",
      cell: (log) => {
        const link = getEntityLink(log);

        return (
          <>
            <p className="text-base leading-5 text-gray-800 capitalize">
              {log.entityType}
            </p>
            <div className="flex items-center gap-1 text-sm leading-5 text-gray-400">
              <span className="truncate">{log.entityId}</span>
              {link && (
                <Link
                  href={link}
                  aria-label="Open item"
                  className="shrink-0 hover:text-blue-600"
                >
                  <ExternalLink className="size-3.5" />
                </Link>
              )}
            </div>
          </>
        );
      },
    },
    {
      header: "Time",
      className: "w-[194px]",
      cell: (log) => {
        const date = new Date(log.createdAt);

        return (
          <div className="text-sm leading-4.5 text-gray-800">
            <p>{date.toLocaleTimeString("en-US")}</p>
            <p>
              {date.toLocaleDateString("en-US", {
                weekday: "short",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        );
      },
    },
    {
      header: <TableSortHeader options={auditLogSortOptions} />,
      className: "w-[86px]",
      cell: (log) => (
        <TableRowActions
          viewHref={`/admin/audit-logs/${log.id}`}
          showDelete={canDelete}
          onDelete={() => deleteOneAuditLogMutation.mutate(log.id)}
        />
      ),
    },
  ];

  return (
    <div className="min-h-full bg-gray-100 font-mono">
      <PageHeader>
        <AdminPagination meta={data.payload.metadata} />
        {/* Super admin only */}
        <Can permission="auditLogs:delete">
          <Button
            onClick={() => setIsOpen(true)}
            className="ml-auto rounded-none h-10 bg-red-500 hover:bg-red-600 px-4 py-2 text-white"
          >
            <Shredder />
            Clear all logs
          </Button>
        </Can>
        <DeleteDialog
          open={isOpen}
          onClose={() => setIsOpen(false)}
          title="Are you sure you want to clear all logs?"
          description="This action is permanent and cannot be undone."
          onConfirm={() => deleteAuditLogsMutation.mutate()}
          pending={deleteAuditLogsMutation.isPending}
          success={deleteAuditLogsMutation.isSuccess}
        />
      </PageHeader>

      <div className="space-y-6 p-6">
        <FilterPanel
          onApply={() =>
            setParams({ search, category, action, user, page: "1" })
          }
          onClear={() => {
            setSearch("");
            setCategory("");
            setAction("");
            setParams({
              search: "",
              category: "",
              action: "",
              user: "",
              actorUserId: "",
              page: "1",
            });
          }}
        >
          <div className="relative">
            <input
              className="h-11.5 w-full border border-gray-200 px-2.5 text-sm outline-none focus:border-blue-600"
              placeholder="Search by username, email, entity or path"
              maxLength={200}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute top-3.75 right-2.5 size-4 text-gray-300" />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <FilterSelect
              placeholder="Category"
              value={category}
              onChange={setCategory}
              options={categoryOptions}
            />
            <FilterSelect
              placeholder="Action"
              value={action}
              onChange={setAction}
              options={actionOptions}
            />
            <FilterSelect
              placeholder="User"
              value={user}
              onChange={setUser}
              options={userOptions}
            />
          </div>
        </FilterPanel>

        <DataTable
          columns={columns}
          data={data.payload.data}
          getRowKey={(log) => log.id}
          error={error}
        />
      </div>
    </div>
  );
}

export default AdminAuditLogsTable;
