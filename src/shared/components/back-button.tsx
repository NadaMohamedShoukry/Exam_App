"use client";
import { MoveLeft } from "lucide-react";
import { useRouter } from "next/navigation";
function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="border-[1.5px] border-gray-200 hover:bg-gray-50 size-10 flex items-center justify-center"
    >
      <MoveLeft className="size-6 " />
    </button>
  );
}

export default BackButton;
