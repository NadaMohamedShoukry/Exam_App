"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, ChevronUp, ExternalLink, Save, X } from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import PageHeader from "@/features/admin-dashboard/components/page-header";
import useDiplomas from "@/features/diplomas/lib/api/queries/useDiplomas";
import useUploadImage from "@/shared/lib/api/mutations/useUploadImage";
import useSaveExam from "../lib/api/mutations/useSaveExam";
import { examSchema } from "../lib/schemas/exams.schema";
import { IExamDetails, ISaveExamRequest } from "../lib/types/exams";
import ExamImageUpload from "./exam-image-upload";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

// no exam = add, with exam = edit
function AdminExamForm({ exam }: { exam?: IExamDetails }) {
  const router = useRouter();
  const saveExamMutation = useSaveExam(exam?.id);
  const uploadImageMutation = useUploadImage();
  const diplomas = useDiplomas();
  const [preview, setPreview] = useState(exam?.image ?? "");
  const [file, setFile] = useState<File>();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<ISaveExamRequest>({
    resolver: zodResolver(examSchema),
    defaultValues: {
      title: exam?.title ?? "",
      description: exam?.description ?? "",
      image: exam?.image ?? "",
      diplomaId: exam?.diplomaId ?? "",
      duration: exam?.duration ?? 20,
    },
  });

  function handleFile(newFile: File) {
    uploadImageMutation.mutate(newFile, {
      onSuccess: (data) => {
        setValue("image", data.payload.url, { shouldValidate: true });
        setFile(newFile);
        setPreview(URL.createObjectURL(newFile));
      },
    });
  }

  function removeImage() {
    setValue("image", "", { shouldValidate: true });
    setFile(undefined);
    setPreview("");
  }

  function changeDuration(step: number) {
    const next = Math.max(1, (getValues("duration") || 0) + step);
    setValue("duration", next, { shouldValidate: true });
  }

  function onSubmit(values: ISaveExamRequest) {
    saveExamMutation.mutate(values, {
      onSuccess: () => router.push("/admin/exams"),
    });
  }

  return (
    <div className="min-h-full bg-gray-100 font-mono">
      <form onSubmit={handleSubmit(onSubmit)}>
        <PageHeader>
          <div>
            <h1 className="text-lg font-semibold">
              {exam?.title ?? "Create new exam"}
            </h1>
            {exam && (
              <p className=" text-sm font-normal text-gray-400">
                Diploma:{" "}
                <Link
                  href={`/admin/diplomas/${exam.diplomaId}`}
                  className="inline-flex items-center gap-1 underline"
                >
                  [{exam.diploma.title}] <ExternalLink className="size-3" />
                </Link>
              </p>
            )}
          </div>

          <div className="ml-auto flex gap-2.5">
            <Link
              href="/admin/exams"
              className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-gray-200 hover:bg-gray-300`}
            >
              <X className="size-4" /> Cancel
            </Link>
            <button
              type="submit"
              disabled={
                saveExamMutation.isPending || uploadImageMutation.isPending
              }
              className={`flex h-10 items-center gap-2.5 px-4 text-sm  bg-emerald-500 hover:bg-emerald-600  text-white disabled:opacity-50`}
            >
              <Save className="size-4" />{" "}
              {saveExamMutation.isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </PageHeader>

        <div className="p-6">
          <h2 className="flex h-10.25 items-center bg-blue-600 px-2.5 font-medium text-white">
            Exam Information
          </h2>

          <div className="grid grid-cols-2 items-start gap-4 bg-white p-4">
            <Field className="gap-1">
              <FieldLabel htmlFor="title" className="text-base">
                Title
              </FieldLabel>
              <Input
                id="title"
                className="rounded-none h-11.5 w-full border border-gray-200 bg-white px-2.5 text-sm outline-none focus:border-blue-600"
                {...register("title")}
              />
              <FieldError errors={[errors.title]} />
            </Field>

            <Field className="gap-1">
              <FieldLabel
                htmlFor="diplomaId"
                className="text-[16px] font-medium font-mono"
              >
                Diploma
              </FieldLabel>
              <Controller
                name="diplomaId"
                control={control}
                render={({ field }) => (
                  <select
                    id="diplomaId"
                    className="h-11.5 w-full border border-gray-200 bg-white px-2.5 text-sm outline-none focus:border-blue-600"
                    {...field}
                  >
                    <option value="">Select a diploma</option>
                    {diplomas.data?.payload.data.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                )}
              />
              <FieldError errors={[errors.diplomaId]} />
            </Field>

            <Field className="gap-1">
              <FieldLabel className="text-[16px] font-medium font-mono">
                Image
              </FieldLabel>
              <ExamImageUpload
                preview={preview}
                file={file}
                isUploading={uploadImageMutation.isPending}
                onFile={handleFile}
                onRemove={removeImage}
              />
              {uploadImageMutation.error && (
                <p className="text-sm text-red-600">
                  {uploadImageMutation.error.message}
                </p>
              )}
              <FieldError errors={[errors.image]} />
            </Field>

            <Field className="gap-1">
              <FieldLabel
                htmlFor="description"
                className="text-[16px] font-medium font-mono"
              >
                Description
              </FieldLabel>
              <Textarea
                id="description"
                className={`w-full border border-gray-200 bg-white px-2.5 text-sm outline-none focus:border-blue-600 rounded-none h-24.5 resize-none py-2.5`}
                {...register("description")}
              />
              <FieldError errors={[errors.description]} />
            </Field>

            <Field className="gap-1">
              <FieldLabel
                htmlFor="duration"
                className="text-[16px] font-medium font-mono"
              >
                Duration (min)
              </FieldLabel>
              <div className="relative">
                <Input
                  id="duration"
                  type="number"
                  min={1}
                  className={`h-11.5 w-full border border-gray-200 bg-white px-2.5 text-sm outline-none focus:border-blue-600 rounded-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none`}
                  {...register("duration", { valueAsNumber: true })}
                />
                <div className="absolute top-1.5 right-2.5 flex flex-col">
                  <button
                    type="button"
                    aria-label="Increase"
                    onClick={() => changeDuration(1)}
                  >
                    <ChevronUp className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Decrease"
                    onClick={() => changeDuration(-1)}
                  >
                    <ChevronDown className="size-4" />
                  </button>
                </div>
              </div>
              <FieldError errors={[errors.duration]} />
            </Field>
          </div>
        </div>
      </form>
    </div>
  );
}
export default AdminExamForm;
