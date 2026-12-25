"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, X } from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageHeader from "@/features/admin-dashboard/components/page-header";

import { Diploma } from "../lib/types/diplomas";

import useUploadImage from "@/shared/lib/api/mutations/useUploadImage";
import useSaveDiploma from "../lib/api/mutations/useSaveDiploma";
import ImageUpload from "@/shared/components/image-upload";
import {
  DiplomaFormValues,
  diplomaSchema,
} from "../lib/schemas/diplomas.schema";

// no diploma = add, with diploma = edit
function AdminDiplomaForm({ diploma }: { diploma?: Diploma }) {
  const router = useRouter();

  const [preview, setPreview] = useState(diploma?.image);
  const uploadImageMutation = useUploadImage();
  const saveMutation = useSaveDiploma(diploma?.id);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DiplomaFormValues>({
    resolver: zodResolver(diplomaSchema),
    defaultValues: {
      title: diploma?.title ?? "",
      description: diploma?.description ?? "",
      image: diploma?.image ?? "",
    },
  });

  //  when the user picks or drops an image
  function handleFile(file: File) {
    uploadImageMutation.mutate(file, {
      onSuccess: (data) => {
        setValue("image", data.payload.url, { shouldValidate: true });
        setPreview(URL.createObjectURL(file)); // show the local file
      },
    });
  }

  function onSubmit(values: DiplomaFormValues) {
    saveMutation.mutate(values, {
      onSuccess: () => router.push("/admin/diplomas"),
    });
  }
  const error = uploadImageMutation.error ?? saveMutation.error;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="min-h-full bg-gray-100 font-mono"
    >
      <PageHeader>
        <div className="ml-auto flex gap-2.5">
          <Link
            href="/admin/diplomas"
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-gray-200 text-gray-800`}
          >
            <X className="size-4" /> Cancel
          </Link>
          <button
            type="submit"
            disabled={uploadImageMutation.isPending || saveMutation.isPending}
            className={`flex h-10 items-center gap-2.5 px-4 text-sm bg-emerald-500 text-white disabled:opacity-50`}
          >
            <Save className="size-4" />{" "}
            {saveMutation.isPending ? "Saving..." : "Save"}
          </button>
        </div>
      </PageHeader>

      <div className="p-6">
        <h2 className="bg-blue-600 px-2.5 py-2 font-medium text-white">
          Diploma Information
        </h2>

        <div className="space-y-4 bg-white p-4">
          {/* Image */}
          <Field className="gap-1">
            <p className="text-gray-800">Image</p>
            <ImageUpload
              preview={preview}
              isUploading={uploadImageMutation.isPending}
              onFile={handleFile}
            />
            <FieldError errors={[errors.image]} />
          </Field>
          {/* Title */}
          <Field className="gap-1">
            <FieldLabel htmlFor="title" className="text-base text-gray-800">
              Title
            </FieldLabel>
            <Input
              id="title"
              className={`h-[46px] rounded-none border-gray-200 shadow-none focus-visible:ring-0 focus-visible:border-blue-600`}
              {...register("title")}
            />
            <FieldError errors={[errors.title]} />
          </Field>
          {/* Description */}
          <Field className="gap-1">
            <FieldLabel
              htmlFor="description"
              className="text-base text-gray-800"
            >
              Description
            </FieldLabel>
            <Textarea
              id="description"
              className={`h-[129px] resize-none rounded-none border-gray-200 shadow-none focus-visible:ring-0 focus-visible:border-blue-600`}
              {...register("description")}
            />
            <FieldError errors={[errors.description]} />
          </Field>

          {error && <p className="text-sm text-red-600">{error.message}</p>}
        </div>
      </div>
    </form>
  );
}
export default AdminDiplomaForm;
