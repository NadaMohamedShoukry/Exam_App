"use client";

import useDiplomaById from "@/features/diplomas/lib/api/queries/useDiplomaById";
import UserDashboardPageHeading from "@/features/user-dashboard/components/user-dashboard-page-heading";
import UserDiplomaExamsList from "../components/user-diploma-exams-list";

interface UserDiplomaExamsPageProps {
  diplomaId: string;
}

function UserDiplomaExamsLayout({ diplomaId }: UserDiplomaExamsPageProps) {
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
      <UserDashboardPageHeading
        title={`${diploma?.title} Exams`}
        showBackButton={true}
      />

      <UserDiplomaExamsList diplomaId={diplomaId} />
    </div>
  );
}

export default UserDiplomaExamsLayout;
