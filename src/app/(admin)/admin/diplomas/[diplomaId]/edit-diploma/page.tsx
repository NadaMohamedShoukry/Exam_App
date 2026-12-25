import AdminEditDiploma from "@/features/diplomas/components/admin-edit-diploma";

interface EditDiplomaPageProps {
  params: Promise<{ diplomaId: string }>;
}
async function EditDiplomaPage({ params }: EditDiplomaPageProps) {
  const { diplomaId } = await params;
  return <AdminEditDiploma diplomaId={diplomaId} />;
}

export default EditDiplomaPage;
