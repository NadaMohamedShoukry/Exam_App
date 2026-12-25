"use client";

import useDiplomaById from "../lib/api/queries/useDiplomaById";
import AdminDiplomaForm from "./admin-diploma-form";

function AdminEditDiploma({ diplomaId }: { diplomaId: string }) {
  const { data, isPending, isError } = useDiplomaById(diplomaId);

  if (isPending) return <p className="p-6">Loading...</p>;
  if (isError) return <p className="p-6">Could not load the diploma.</p>;

  // the form is created after the data arrives, so it starts filled
  return <AdminDiplomaForm diploma={data.payload.diploma} />;
}
export default AdminEditDiploma;
