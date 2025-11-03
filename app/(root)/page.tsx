import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import InterviewCard from "@/components/InterviewCard";

import { Hero } from "@/components/hero";
// import { Leva } from "leva";

import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewsByUserId,
  getLatestInterviews,
} from "@/lib/actions/general.action";

async function Home() {
  const user = await getCurrentUser();

  const [userInterviews, allInterview] = await Promise.all([
    getInterviewsByUserId(user?.id!),
    getLatestInterviews({ userId: user?.id! }),
  ]);

  const hasPastInterviews = userInterviews?.length! > 0;
  const hasUpcomingInterviews = allInterview?.length! > 0;

  return (
    // <main className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-white">
    <div className="container mx-auto px-4 py-12 max-w-7xl relative z-10">
      {/* Hero Section */}
      <Hero />
      {/* <section className="relative overflow-hidden bg-black-100 rounded-3xl p-12 mb-16 border border-gray-200 shadow-xl">
       
        <div className="relative flex items-center justify-between max-w-full gap-12">
          <div className="flex flex-col gap-8 flex-1">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-white-100 to-black-700 bg-clip-text text-white leading-tight">
                Get Interview-Ready with AI-Powered Practice
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl">
                Practice real interview questions & receive instant,
                personalized feedback to boost your confidence
              </p>
            </div>
            <Button
              asChild
              className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 
                text-white font-medium py-7 px-10 rounded-2xl shadow-lg hover:shadow-indigo-500/25 
                transition-all duration-300 w-fit text-lg group relative overflow-hidden"
            >
              <Link href="/interview" className="flex items-center gap-2">
                Start Your Interview
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
            </Button>
          </div>
          <div className="relative flex-1 flex justify-end">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-transparent z-10 max-sm:hidden" />
            <Image
              src="/robot.png"
              alt="AI Interview Assistant"
              width={500}
              height={500}
              className="max-sm:hidden object-contain relative z-0"
              priority
            />
          </div>
        </div>
      </section> */}

      {/* Interview Sections */}
      <div className="space-y-16 relative z-20">
        {/* Your Interviews Section */}
        <section className="relative">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-1 bg-gradient-to-b from-blue-400 to-violet-400 rounded-full" />
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-white to-slate-200 bg-clip-text text-transparent">
                  Your Interviews
                </h2>
              </div>
              <p className="text-slate-400 ml-3">
                Track your interview practice sessions and view feedback
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {hasPastInterviews ? (
              userInterviews?.map((interview) => (
                <InterviewCard
                  key={interview.id}
                  userId={user?.id}
                  interviewId={interview.id}
                  role={interview.role}
                  type={interview.type}
                  techstack={interview.techstack}
                  createdAt={interview.createdAt}
                />
              ))
            ) : (
              <div
                className="col-span-full rounded-2xl bg-gradient-to-b from-slate-800/50 to-slate-800/30 
                  border border-slate-700/50 backdrop-blur-sm p-12 text-center"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-slate-700/30 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-slate-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                  </div>
                  <p className="text-slate-400 text-lg">
                    You haven&apos ;t taken any interviews yet
                  </p>
                  <Button
                    asChild
                    className="mt-4 bg-slate-700/50 hover:bg-slate-700 text-white rounded-xl px-6 py-3 transition-colors"
                  >
                    <Link href="/interview">Start Your First Interview</Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Available Interviews Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-1 bg-gradient-to-b from-blue-400 to-violet-400 rounded-full" />
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-white to-slate-200 bg-clip-text text-transparent">
                  Available Interviews
                </h2>
              </div>
              <p className="text-slate-400 ml-3">
                Choose from our curated list of interview scenarios
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {hasUpcomingInterviews ? (
              allInterview?.map((interview) => (
                <InterviewCard
                  key={interview.id}
                  userId={user?.id}
                  interviewId={interview.id}
                  role={interview.role}
                  type={interview.type}
                  techstack={interview.techstack}
                  createdAt={interview.createdAt}
                />
              ))
            ) : (
              <div
                className="col-span-full rounded-2xl bg-gradient-to-b from-slate-800/50 to-slate-800/30 
                  border border-slate-700/50 backdrop-blur-sm p-12 text-center"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-slate-700/30 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-slate-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-slate-400 text-lg">
                    No interviews available at the moment
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
