import { Button } from "@/components/ui/button";
import ImageUpload from "@/shared/components/image-upload";
import { Download, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  preview: string;
  file?: File; // only for a newly picked image
  isUploading: boolean;
  onFile: (file: File) => void;
  onRemove: () => void;
};

function ExamImageUpload({
  preview,
  file,
  isUploading,
  onFile,
  onRemove,
}: Props) {
  // no image yet: show the drop box
  if (!preview)
    return <ImageUpload isUploading={isUploading} onFile={onFile} />;

  const name = file?.name ?? preview.split("/").pop();

  return (
    <div className="flex h-24.5 items-center gap-2.5 border border-gray-200 bg-gray-50 pr-6 pl-1.5">
      <Image
        src={preview}
        alt="Exam"
        width={86}
        height={86}
        className="size-21.5 object-cover"
      />
      <span className="min-w-0 flex-1 truncate text-sm">{name}</span>

      {file && (
        <span className="border-r pr-2.5 text-xs text-gray-400">
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </span>
      )}
      <Link
        href={preview}
        download={name}
        aria-label="Download image"
        className="text-blue-600"
      >
        <Download className="size-4" />
      </Link>
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove image"
        className="text-red-600"
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  );
}
export default ExamImageUpload;
