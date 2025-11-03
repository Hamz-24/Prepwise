import dayjs from "dayjs";
import Link from "next/link";
import Image from "next/image";

import { Button } from "./ui/button";
import DisplayTechIcons from "./DisplayTechIcons";

import { cn } from "@/lib/utils";
import { getFeedbackByInterviewId } from "@/lib/actions/general.action";

const InterviewCard = async ({
  interviewId,
  userId,
  role,
  type,
  techstack,
  createdAt,
}: InterviewCardProps) => {
  const feedback =
    userId && interviewId
      ? await getFeedbackByInterviewId({
          interviewId,
          userId,
        })
      : null;

  const normalizedType = /mix/gi.test(type) ? "Mixed" : type;

  const badgeColor =
    {
      Behavioral: "bg-light-400 text-light-900",
      Mixed: "bg-light-600 text-light-900",
      Technical: "bg-light-800 text-light-50",
    }[normalizedType] || "bg-light-600 text-light-900";

  const formattedDate = dayjs(
    feedback?.createdAt || createdAt || Date.now()
  ).format("MMM D, YYYY");

  return (
    <div className="group relative bg-black/30 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-800/50 backdrop-blur-[4px] hover:border-slate-700/50 hover:bg-black/40">
      <div className="p-4">
        {/* Header with Image and Badge */}
        <div className="relative flex items-center gap-4">
          {/* Circle Image */}
          {/* <div className="relative w-24 h-24 flex-shrink-0">
            <Image
              src={getRandomInterviewCover()}
              alt="cover"
              width={96}
              height={96}
              className="rounded-full object-cover ring-2 ring-slate-700 shadow-lg"
              priority
            />
          </div>

                      */}
          <div className="flex-1 min-w-0">
            <h3 className="text-xxl font-bold text-white/90">
              {role} Interview
            </h3>
          </div>

          <div
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-full",
              badgeColor,
              "shadow-sm backdrop-blur-sm"
            )}
          >
            {normalizedType}
          </div>
        </div>
      </div>{" "}
      {/* Card Content */}
      <div className="p-4">
        {/* Info and Score Section */}
        <div className="flex items-center justify-between mb-4 text-sm text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Image
                src="/calendar.svg"
                width={14}
                height={14}
                alt="date"
                className="opacity-60"
              />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Image
                src="/star.svg"
                width={14}
                height={14}
                alt="score"
                className="opacity-60"
              />
              {feedback?.totalScore || "---"}/100
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-300 line-clamp-2 mb-4">
          {feedback?.finalAssessment ||
            "Ready to showcase your skills? Take this interview to receive personalized feedback and improve your chances."}
        </p>

        {/* Tech Stack */}
        <div className="flex items-center justify-between py-3 border-t border-slate-800/50 mb-4">
          <span className="text-xs font-medium text-slate-400 uppercase">
            Tech Stack
          </span>
          <DisplayTechIcons techStack={techstack} />
        </div>

        {/* Action Button */}
        <Button
          className={cn(
            "w-full rounded-lg py-2.5 text-sm font-semibold transition-all duration-300",
            feedback
              ? "bg-gray-700 hover:bg-gray-800 text-white"
              : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg"
          )}
        >
          <Link
            href={
              feedback
                ? `/interview/${interviewId}/feedback`
                : `/interview/${interviewId}`
            }
            className="flex items-center justify-center gap-2"
          >
            {feedback ? (
              <>
                View Feedback
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </>
            ) : (
              <>
                Start Interview
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7-7 7M5 12h16"
                  />
                </svg>
              </>
            )}
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default InterviewCard;
