import Image from "next/image";
import { Diploma } from "../lib/types/diplomas";
import Link from "next/link";
interface DiplomaCardProps {
  diploma: Diploma;
}

function UserDiplomaCard({ diploma }: DiplomaCardProps) {
  return (
    <Link href={`/dashboard/diplomas/${diploma.id}/exams`}>
      <article className="group relative aspect-3/4 overflow-hidden bg-gray-900">
        <Image
          src={diploma.image}
          alt={diploma.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-x-2.5 bottom-2.5 bg-blue-600/75 px-4 py-4 text-white">
          <h2 className="mb-1 font-mono text-xl font-semibold ">
            {diploma.title}
          </h2>

          <p className="font-mono text-sm font-normal  text-white">
            {diploma.description}
          </p>
        </div>
      </article>
    </Link>
  );
}

export default UserDiplomaCard;
