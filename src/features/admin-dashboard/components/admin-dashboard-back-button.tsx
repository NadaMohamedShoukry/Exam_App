"use client";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

function AdminDashboardBackButton() {
  const router = useRouter();
  return (
    <Button
      variant="outline"
      onClick={() => router.back()}
      className="border border-blue-600 h-19.25 w-9.5 rounded-none "
      size="icon"
    >
      <ChevronLeft className="size-5 text-blue-600" />
    </Button>
  );
}

export default AdminDashboardBackButton;
