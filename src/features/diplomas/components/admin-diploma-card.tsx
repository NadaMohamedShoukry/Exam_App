import Image from "next/image";
import { Diploma } from "../lib/types/diplomas";

type AdminDiplomaCard = {
  diploma: Diploma;
};
function AdminDiplomaCard({ diploma }: AdminDiplomaCard) {
  return (
    <div className="p-6">
      <div className="space-y-4 bg-white p-4 text-sm">
        <div>
          <p className="mb-1 text-gray-400 ">Image</p>
          <Image
            src={diploma.image}
            alt={diploma.title}
            width={300}
            height={300}
            className=" object-cover"
          />
        </div>

        <div>
          <p className="mb-1 text-gray-400">Title</p>
          <p>{diploma.title}</p>
        </div>

        <div>
          <p className="mb-1 text-gray-400">Description</p>
          <p className="leading-5.25 text-gray-800">{diploma.description}</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDiplomaCard;
