"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CircleHelp, Timer } from "lucide-react";

import { IExam } from "../lib/types/exams";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface ExamCardProps {
  exam: IExam;
}

function UserExamCard({ exam }: ExamCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article className=" group relative flex gap-4 bg-blue-50 p-4 h-34">
      {/* Exam Image */}
      <div className="relative size-25 shrink-0 overflow-hidden bg-blue-100 border border-blue-300">
        <Image
          src={exam.image}
          alt={exam.title}
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>

      {/* Exam Details */}
      <div className="min-w-0 flex-1">
        {/* Header */}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[20px] font-mono font-semibold text-blue-600">
            {exam.title}
          </h2>

          <div className="flex shrink-0 items-center gap-1.5 text-sm text-gray-800">
            <span className="flex items-center gap-1.5">
              <CircleHelp className="size-4" />
              {exam.questionsCount} Questions
            </span>
            <span>|</span>
            <span className="flex items-center gap-1.5">
              <Timer className="size-4" />
              {exam.duration} minutes
            </span>
          </div>
        </div>

        {/* Description */}
        <p
          className={`text-sm  font-mono font-normal text-gray-500 ${
            isExpanded ? "" : "line-clamp-3"
          }`}
        >
          {exam.description}
          {exam.description.length > 150 && (
            <Button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="ml-2 inline font-semibold text-gray-800 hover:text-blue-600"
            >
              {isExpanded ? "See Less" : "See More"}
            </Button>
          )}
        </p>
      </div>
      {/* Start Exam Overlay */}
      <div className="absolute right-2.5 bottom-2.5 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
        <Button
          nativeButton={false}
          className="bg-blue-600 rounded-none font-mono font-normal py-1.5 px-4 w-25.5 text-sm hover:bg-blue-400"
          render={
            <Link
              href={`/dashboard/diplomas/${exam.diplomaId}/exams/${exam.id}`}
            />
          }
        >
          START
          <ArrowRight />
        </Button>
      </div>
    </article>
  );
}

export default UserExamCard;
