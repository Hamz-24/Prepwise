"use client";

import Link from "next/link";
import { GL } from "./gl";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { useState } from "react";

export function Hero() {
  const [hovering, setHovering] = useState(false);

  return (
    <div className="relative min-h-screen">
      {/* 3D Background with blur effect */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <GL hovering={hovering} />
          {/* <div className="absolute inset-0 backdrop-blur-[4px] bg-black/30" /> */}
        </div>
      </div>

      {/* Additional gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background/40 z-[1]" />
      {/* Content */}
      <div
        className="relative z-10 container mx-auto px-5 min-h-[90vh] flex flex-col items-center"
        style={{ paddingTop: "2vh" }}
      >
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full 
                     border border-slate-700 bg-slate-800/50 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-sm font-medium bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              AI-Powered Interview Practice
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Master Your{" "}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Interview Skills
            </span>
            <br />
            with AI Assistant
          </h1>

          <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Practice interviews with our AI-powered platform. Get real-time
            feedback, personalized coaching, and improve your chances of landing
            your dream job.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 
                        text-white px-8 py-6 rounded-xl text-lg font-medium transition-all duration-200 
                        shadow-lg hover:shadow-blue-500/25"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              asChild
            >
              <Link href="/interview">Start Practice Interview</Link>
            </Button>
            <Button
              className="bg-slate-800/50 hover:bg-slate-700/50 text-white border border-slate-700
                        px-8 py-6 rounded-xl text-lg font-medium transition-all duration-200"
              variant="outline"
              asChild
            >
              <Link href="#features">Learn More</Link>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center px-4 py-3 rounded-xl bg-slate-800/30 backdrop-blur-sm border border-slate-700">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                1000+
              </div>
              <div className="text-sm text-slate-400 mt-1">Interviews</div>
            </div>
            <div className="text-center px-4 py-3 rounded-xl bg-slate-800/30 backdrop-blur-sm border border-slate-700">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                50+
              </div>
              <div className="text-sm text-slate-400 mt-1">Tech Stacks</div>
            </div>
            <div className="text-center px-4 py-3 rounded-xl bg-slate-800/30 backdrop-blur-sm border border-slate-700">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                95%
              </div>
              <div className="text-sm text-slate-400 mt-1">Success Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
