import AdminDiplomaDetails from "@/features/diplomas/components/admin-diploma-details";

interface DiplomasDetailsPageProps {
  params: Promise<{ diplomaId: string }>;
}

async function AdminDiplomasDetailsPage({ params }: DiplomasDetailsPageProps) {
  const { diplomaId } = await params;
  return <AdminDiplomaDetails diplomaId={diplomaId} />;
}

export default AdminDiplomasDetailsPage;
