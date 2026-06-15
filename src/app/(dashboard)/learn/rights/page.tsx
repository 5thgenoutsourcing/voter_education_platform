"use client";

import { motion } from "motion/react";
import RightsExplorer from "@/components/education/RightsExplorer";

export default function RightsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">
          Your Constitutional Rights
        </h2>
        <p className="text-white/50 mt-2">
          Explore every right and freedom guaranteed to you under Chapter 4 of
          the Constitution of Kenya, 2010.
        </p>
      </div>

      <RightsExplorer />
    </motion.div>
  );
}
