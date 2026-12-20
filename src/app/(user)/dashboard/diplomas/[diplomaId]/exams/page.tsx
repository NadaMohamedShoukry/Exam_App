import UserDiplomaExamsPage from "@/features/exams/components/user-diploma-exams-page";

interface ExamsPageProps {
  params: Promise<{ diplomaId: string }>;
}

async function Examspage({ params }: ExamsPageProps) {
  const { diplomaId } = await params;

  return <UserDiplomaExamsPage diplomaId={diplomaId} />;
}

export default Examspage;
