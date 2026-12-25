import { CloudUpload, FileImage } from "lucide-react";
import Image from "next/image";

type ImageUploadProps = {
  preview?: string;
  isUploading: boolean;
  onFile: (file: File) => void;
};

function ImageUpload({ preview, isUploading, onFile }: ImageUploadProps) {
  return (
    <label
      className="flex h-[88px] cursor-pointer items-center gap-4 border border-gray-200 px-6 focus-within:border-blue-600"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault(); // stop the browser from opening the file
        const file = e.dataTransfer.files[0];
        if (file) onFile(file);
      }}
    >
      {preview ? (
        <Image
          src={preview}
          alt="Selected"
          width={64}
          height={64}
          className="object-cover"
        />
      ) : (
        <FileImage className="size-10 text-gray-200" strokeWidth={1} />
      )}

      <span className="flex flex-1 items-center justify-center gap-2.5 text-xs text-gray-600">
        <CloudUpload className="size-6" strokeWidth={1} />
        {isUploading ? (
          "Uploading..."
        ) : (
          <>
            Drop an image here or{" "}
            <span className="text-blue-600">select from your computer</span>
          </>
        )}
      </span>

      <input
        type="file"
        accept="image/*"
        className="sr-only"
        disabled={isUploading}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFile(file);
        }}
      />
    </label>
  );
}
export default ImageUpload;
