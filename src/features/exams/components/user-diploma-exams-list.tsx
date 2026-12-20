"use client";

import { useEffect, useRef } from "react";
import useInfiniteDiplomaExams from "../lib/api/queries/useInfiniteExams";
import UserExamCard from "./user-exam-card";

interface UserDiplomaExamsListProps {
  diplomaId: string;
}

function UserDiplomaExamsList({ diplomaId }: UserDiplomaExamsListProps) {
  // Reference to the div to detect when the user reaches the bottom of the diplomas list.
  // Null -> because React assigns it after rendering.
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const {
    data,
    isPending,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteDiplomaExams({
    diplomaId,
    limit: 12,
  });

  useEffect(() => {
    // Returns the actual HTML div element after React renders it
    const element = loadMoreRef.current;

    // isFetchingNextPage: We're already fetching another page
    if (!element || !hasNextPage || isFetchingNextPage) return;

    // IntersectionObserver: It's a browser API that tells you when an element becomes visible inside another element or the viewport.
    const observer = new IntersectionObserver(
      // The browser calls this callback whenever the observed element's intersection status changes.
      ([entry]) => {
        if (entry.isIntersecting) {
          // True : element has entered the observation area
          fetchNextPage();
        }
      },
      {
        // The browser expands the observation area by 200px at the bottom.
        rootMargin: "200px",
      },
    );
    // Watch this element and notify me when it enters or leaves the observation area.
    observer.observe(element);

    // Cleanup or you will have many observers on one element
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isPending) {
    // TODO: add skeleton
    return <p>Loading exams...</p>;
  }

  if (isError) {
    return <p className="text-red-500">{error.message}</p>;
  }

  // FlatMap => Because data.pages is an array of pages, and each page contains an array of diplomas.
  const exams = data?.pages.flatMap((page) => page.payload.data) ?? [];

  return (
    <div className="space-y-8">
      {exams.length === 0 ? (
        <p className="text-center text-gray-500 font-bold">
          No diploma exams found.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <UserExamCard key={exam.id} exam={exam} />
          ))}
        </div>
      )}

      <div
        ref={loadMoreRef}
        className="flex min-h-15.75 items-center justify-center"
      >
        {isFetchingNextPage && (
          <p className="text-[16px] text-gray-600">Scroll for more diplomas</p>
        )}

        {!hasNextPage && exams.length > 0 && (
          <p className="text-[16px] text-gray-600">End of the list.</p>
        )}
      </div>
    </div>
  );
}

export default UserDiplomaExamsList;
