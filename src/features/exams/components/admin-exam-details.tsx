"use client";

import Link from "next/link";

import { Ban, ExternalLink, PenLine, Trash2 } from "lucide-react";
import PageHeader from "@/features/admin-dashboard/components/page-header";

import { useRouter } from "next/navigation";
import useExamById from "../lib/api/queries/useExamById";
import useDeleteExam from "../lib/api/mutations/useDeleteExam";
import AdminExamCard from "./admin-exam-card";

function AdminExamDetails({ examId }: { examId: string }) {
  const router = useRouter();
  const { data, isPending, isError } = useExamById(examId);

  const deleteExamMutation = useDeleteExam();

  if (isPending) return <p className="p-6">Loading...</p>;
  if (isError) return <p className="p-6">Could not load the diploma.</p>;

  const exam = data.payload.exam;

  function handleDeleteDiploma() {
    deleteExamMutation.mutate(exam.id, {
      onSuccess: () => {
        router.replace("/admin/exams");
      },
    });
  }

  return (
    <div className="min-h-full bg-gray-100 font-mono">
      <PageHeader>
        <div className="flex flex-col">
          {" "}
          <h1 className="font-sans text-lg font-semibold">{exam.title}</h1>
          <div className="text-gray-400 flex gap-1">
            <p>Diploma:</p>
            <Link
              className="flex items-center gap-0.5 underline"
              href={`/admin/diplomas/${exam.diplomaId}`}
            >
              {exam.diploma.title} <ExternalLink className="size-3.5" />
            </Link>
          </div>
        </div>

        <div className="ml-auto flex gap-2.5">
          <span
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-gray-200 text-gray-800`}
          >
            <Ban className="size-4" />
            {exam.immutable ? "Immutable" : "Mutable"}
          </span>

          <Link
            href={`/admin/exams/${exam.id}/edit-exam`}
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
      <AdminExamCard exam={exam} />
    </div>
  );
}

export default AdminExamDetails;
