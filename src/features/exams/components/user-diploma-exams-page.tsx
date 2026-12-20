"use client";

import useDiplomaById from "@/features/diplomas/lib/api/queries/useDiplomaById";
import UserDashboardPageHeading from "@/features/user-dashboard/components/user-dashboard-page-heading";
import UserDiplomaExamsList from "./user-diploma-exams-list";

interface UserDiplomaExamsPageProps {
  diplomaId: string;
}

function UserDiplomaExamsPage({ diplomaId }: UserDiplomaExamsPageProps) {
  console.log("in page", diplomaId);
  const { data, isPending, isError } = useDiplomaById(diplomaId);
  console.log("I am data", data?.payload);
  if (isPending) return <p>Loading diploma...</p>;

  if (isError || !data?.payload.diploma) {
    return <p>Unable to load diploma.</p>;
  }

  const diploma = data?.payload.diploma;

  return (
    <div className="space-y-6">
      {/* Replace with your reusable Breadcrumb component */}
      <div>Diplomas / {diploma?.title} / Exams</div>

      <UserDashboardPageHeading title={`${diploma?.title} Exams`} />

      <UserDiplomaExamsList diplomaId={diplomaId} />
    </div>
  );
}

export default UserDiplomaExamsPage;
