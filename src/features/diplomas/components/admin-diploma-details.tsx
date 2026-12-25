"use client";

import Link from "next/link";

import { Ban, PenLine, Trash2 } from "lucide-react";
import PageHeader from "@/features/admin-dashboard/components/page-header";
import useDiplomaById from "../lib/api/queries/useDiplomaById";
import AdminDiplomaCard from "./admin-diploma-card";
import { Button } from "@/components/ui/button";
import useDeleteDiploma from "../lib/api/mutations/useDeleteDiploma";
import { useRouter } from "next/navigation";

function AdminDiplomaDetails({ diplomaId }: { diplomaId: string }) {
  const router = useRouter();
  const { data, isPending, isError } = useDiplomaById(diplomaId);

  const deleteDiplomaMutation = useDeleteDiploma();

  if (isPending) return <p className="p-6">Loading...</p>;
  if (isError) return <p className="p-6">Could not load the diploma.</p>;

  const diploma = data.payload.diploma;

  function handleDeleteDiploma() {
    deleteDiplomaMutation.mutate(diploma.id, {
      onSuccess: () => {
        router.replace("/admin/diplomas");
      },
    });
  }

  return (
    <div className="min-h-full bg-gray-100 font-mono">
      <PageHeader>
        <h1 className="font-sans text-lg font-bold">{diploma.title}</h1>

        <div className="ml-auto flex gap-2.5">
          <span
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-gray-200 text-gray-800`}
          >
            <Ban className="size-4" />
            {diploma.immutable ? "Immutable" : "Mutable"}
          </span>

          <Link
            href={`/admin/diplomas/${diploma.id}/edit-diploma`}
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-blue-600 text-white  hover:bg-blue-700`}
          >
            <PenLine className="size-4" />
            Edit
          </Link>

          <button
            type="button"
            onClick={() => handleDeleteDiploma()}
            className={`flex h-10 items-center rounded-none gap-2.5 px-4 text-sm bg-red-600 text-white hover:bg-red-700`}
          >
            <Trash2 className="size-4" />
            Delete
          </button>
        </div>
      </PageHeader>
      <AdminDiplomaCard diploma={diploma} />
    </div>
  );
}

export default AdminDiplomaDetails;
