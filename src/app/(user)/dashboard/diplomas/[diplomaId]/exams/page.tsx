import UserDiplomaExamsLayout from "@/features/exams/layout/user-diploma-exams-layout";

interface ExamsPageProps {
  params: Promise<{ diplomaId: string }>;
}

async function Examspage({ params }: ExamsPageProps) {
  const { diplomaId } = await params;

  return <UserDiplomaExamsLayout diplomaId={diplomaId} />;
}

export default Examspage;
