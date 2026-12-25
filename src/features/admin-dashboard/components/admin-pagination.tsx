import { PaginationMetadata } from "@/features/diplomas/lib/types/diplomas";
import useListParams from "@/shared/hooks/use-list-params";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  meta: PaginationMetadata;
  //   page: number;
  //   totalPages: number;
  //   limit: number;
  //   onChange: (page: number) => void;
};
// { page, totalPages, limit, onChange }: Props
function AdminPagination({ meta }: Props) {
  const { page, setParams } = useListParams();
  const total = meta?.total ?? 0;
  const limit = meta?.limit ?? 12;
  const totalPages = meta?.totalPages || 1;
  const button =
    "grid size-10 place-items-center bg-gray-200 disabled:text-gray-400";
  return (
    // <div className="flex items-center gap-2 text-sm">
    //   <button
    //     className="size-10 bg-gray-200"
    //     disabled={page <= 1}
    //     onClick={() => onChange(page - 1)}
    //   >
    //     ‹
    //   </button>
    //   <span>
    //     Page {page} of {totalPages}
    //   </span>
    //   <button
    //     className="size-10 bg-gray-200"
    //     disabled={page >= totalPages}
    //     onClick={() => onChange(page + 1)}
    //   >
    //     ›
    //   </button>
    // </div>
    <div className="flex items-center gap-4 bg-white px-6 py-4 text-sm">
      <span>
        {total ? (page - 1) * limit + 1 : 0} - {Math.min(page * limit, total)}{" "}
        of {total}
      </span>
      <div className="flex">
        <button
          className={button}
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => setParams({ page: String(page - 1) })}
        >
          <ChevronLeft className="size-4" />
        </button>
        <span className="grid h-10 w-[133px] place-items-center border-y text-gray-400">
          Page {page} of {totalPages}
        </span>
        <button
          className={button}
          aria-label="Next page"
          disabled={page >= totalPages}
          onClick={() => setParams({ page: String(page + 1) })}
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
export default AdminPagination;
