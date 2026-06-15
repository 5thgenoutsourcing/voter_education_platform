"use client";

import { motion } from "motion/react";
import DevolutionGuide from "@/components/education/DevolutionGuide";

export default function DevolutionPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto"
    >
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white">
          Understanding Devolution
        </h2>
        <p className="text-white/50 mt-2">
          Learn how Kenya&apos;s two-tier government system works and what it
          means for you as a citizen and voter.
        </p>
      </div>

      <DevolutionGuide />
    </motion.div>
  );
}
