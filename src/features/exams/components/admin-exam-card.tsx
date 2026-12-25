import Image from "next/image";

import { IExamDetails } from "../lib/types/exams";

type AdminExamCardProps = {
  exam: IExamDetails;
};
function AdminExamCard({ exam }: AdminExamCardProps) {
  return (
    <div className="p-6">
      <div className="space-y-4 bg-white p-4 text-sm">
        <div>
          <p className="mb-1 text-gray-400 ">Image</p>
          <Image
            src={exam.image}
            alt={exam.title}
            width={300}
            height={300}
            className=" object-cover"
          />
        </div>

        <div>
          <p className="mb-1 text-gray-400">Title</p>
          <p>{exam.title}</p>
        </div>

        <div>
          <p className="mb-1 text-gray-400">Description</p>
          <p className="leading-5.25 text-gray-800">{exam.description}</p>
        </div>
        <div>
          <p className="mb-1 text-gray-400">Diploma</p>
          <p className="leading-5.25 text-gray-800">{exam.diploma.title}</p>
        </div>
        <div>
          <p className="mb-1 text-gray-400">Duration</p>
          <p className="leading-5.25 text-gray-800">{exam.duration}</p>
        </div>
        <div>
          <p className="mb-1 text-gray-400">No. of Questions</p>
          <p className="leading-5.25 text-gray-800">{exam.questionsCount}</p>
        </div>
      </div>
    </div>
  );
}

export default AdminExamCard;
